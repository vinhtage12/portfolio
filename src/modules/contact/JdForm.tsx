'use client';

import { useEffect, useRef, useState, useTransition } from 'react';
import {
  InquiryField,
  MAX_LENGTH,
  TURNSTILE_FIELD,
  WorkMode,
  readText,
  validateInquiry
} from '@functions/submit-inquiry/inquiry';
import { Button } from '@ui/button';
import { FileInput } from '@ui/file-input';
import { Input } from '@ui/input';
import { Label } from '@ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger } from '@ui/select';
import { Textarea } from '@ui/textarea';
import {
  Banknote,
  BriefcaseBusiness,
  Building2,
  Check,
  LoaderCircle,
  Mail,
  MapPin,
  Send,
  UserRound
} from 'lucide-react';
import { useTranslations } from 'next-intl';

import { submitInquiry } from './actions';
import { SubmitStatus } from './constants';
import { Turnstile } from './Turnstile';

import type {
  InquiryError,
  InquiryErrors
} from '@functions/submit-inquiry/inquiry';
import type { LucideIcon } from 'lucide-react';
import type {
  FormEvent,
  HTMLInputAutoCompleteAttribute,
  ReactNode
} from 'react';

const ID_PREFIX = 'jd-';
/** A Radix item cannot have an empty value. */
const NO_WORK_MODE = 'none';

interface ITextField {
  name:
    | InquiryField.SenderName
    | InquiryField.CompanyName
    | InquiryField.Email
    | InquiryField.RoleTitle;
  icon: LucideIcon;
  autoComplete?: HTMLInputAutoCompleteAttribute;
}

const TEXT_FIELDS: ITextField[] = [
  { name: InquiryField.SenderName, icon: UserRound, autoComplete: 'name' },
  {
    name: InquiryField.CompanyName,
    icon: Building2,
    autoComplete: 'organization'
  },
  { name: InquiryField.Email, icon: Mail, autoComplete: 'email' },
  { name: InquiryField.RoleTitle, icon: BriefcaseBusiness }
];

const focusField = (field: string) => {
  document.getElementById(`${ID_PREFIX}${field}`)?.focus();
};

interface IJdFormProps {
  turnstileSiteKey: string;
}

export const JdForm = ({ turnstileSiteKey }: IJdFormProps) => {
  const t = useTranslations('jdForm');
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<SubmitStatus>();
  const [sentFrom, setSentFrom] = useState('');
  const [workMode, setWorkMode] = useState('');
  // Counts the submits that did not go through: moves focus, and renews the used token.
  const [failedCount, setFailedCount] = useState(0);
  const [isPending, startTransition] = useTransition();
  const alertRef = useRef<HTMLDivElement>(null);
  const receiptRef = useRef<HTMLDivElement>(null);

  const isSent = status === SubmitStatus.Sent;
  const failedFields = Object.entries(errors);

  useEffect(() => {
    if (failedCount > 0) {
      alertRef.current?.focus();
    }
  }, [failedCount]);
  useEffect(() => {
    if (isSent) {
      receiptRef.current?.focus();
    }
  }, [isSent]);

  const fail = (nextStatus: SubmitStatus, nextErrors: InquiryErrors = {}) => {
    setStatus(nextStatus);
    setErrors(nextErrors);
    setFailedCount(count => {
      return count + 1;
    });
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isPending) {
      return;
    }
    const form = new FormData(event.currentTarget);
    const nextErrors = validateInquiry(form);
    if (Object.keys(nextErrors).length > 0) {
      fail(SubmitStatus.Invalid, nextErrors);
      return;
    }
    if (!form.get(TURNSTILE_FIELD)) {
      setStatus(SubmitStatus.NotVerified);
      return;
    }

    setErrors({});
    setStatus(undefined);
    startTransition(async () => {
      try {
        const result = await submitInquiry(form);
        if (result.status !== SubmitStatus.Sent) {
          fail(result.status, result.errors);
          return;
        }
        setSentFrom(readText(form, InquiryField.Email));
        setStatus(SubmitStatus.Sent);
      } catch {
        // No network, or a deploy replaced the action.
        fail(SubmitStatus.Failed);
      }
    });
  };

  // An error goes away as soon as its field is fixed; a new one only shows on submit.
  const onChange = (event: FormEvent<HTMLFormElement>) => {
    if (failedFields.length === 0) {
      return;
    }
    const current = validateInquiry(new FormData(event.currentTarget));
    setErrors(
      Object.fromEntries(
        failedFields.filter(([field]) => {
          return current[field as InquiryField];
        })
      )
    );
  };

  const describe = (field: InquiryField) => {
    return {
      id: `${ID_PREFIX}${field}`,
      name: field,
      'aria-invalid': errors[field] ? true : undefined,
      'aria-describedby': errors[field]
        ? `${ID_PREFIX}${field}-error`
        : undefined
    };
  };

  if (isSent) {
    return (
      <div
        ref={receiptRef}
        tabIndex={-1}
        className="grid justify-items-start gap-3 py-6 outline-none"
      >
        <span className="grid size-14 place-items-center rounded-full bg-primary text-primary-foreground">
          <Check aria-hidden="true" className="size-7" />
        </span>
        <h3 className="font-bold text-xl tracking-tight">{t('sent')}</h3>
        <p className="wrap-anywhere">{t('reply', { email: sentFrom })}</p>
        <Button
          variant="outline"
          onClick={() => {
            setWorkMode('');
            setFailedCount(0);
            setStatus(undefined);
          }}
        >
          {t('again')}
        </Button>
      </div>
    );
  }

  const hasAlert =
    status === SubmitStatus.NotVerified || status === SubmitStatus.Failed;

  return (
    <form
      noValidate
      aria-label={t('label')}
      onSubmit={onSubmit}
      onChange={onChange}
      className="grid gap-5"
    >
      {(failedFields.length > 0 || hasAlert) && (
        <div
          ref={alertRef}
          role="alert"
          tabIndex={-1}
          className="rounded-xl border-2 border-destructive px-4 py-3.5"
        >
          {hasAlert && <p>{t(status)}</p>}
          {failedFields.length > 0 && (
            <>
              <strong>{t('fix')}</strong>
              <ul className="mt-1.5 list-disc pl-5">
                {failedFields.map(([field, error]) => {
                  return (
                    <li key={field}>
                      <a
                        className="underline"
                        href={`#${ID_PREFIX}${field}`}
                        onClick={event => {
                          event.preventDefault();
                          focusField(field);
                        }}
                      >
                        {t(`fields.${field as InquiryField}`)}: {t(error)}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </div>
      )}
      <p className="text-muted-foreground text-sm">{t('note')}</p>
      <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
        {TEXT_FIELDS.map(({ name, icon, autoComplete }) => {
          return (
            <Field key={name} name={name} error={errors[name]} isRequired>
              <Input
                {...describe(name)}
                icon={icon}
                type={name === InquiryField.Email ? 'email' : 'text'}
                autoComplete={autoComplete}
                maxLength={MAX_LENGTH[name]}
                required
              />
            </Field>
          );
        })}
        <Field name={InquiryField.WorkMode}>
          <input type="hidden" name={InquiryField.WorkMode} value={workMode} />
          <Select
            value={workMode}
            onValueChange={value => {
              setWorkMode(value === NO_WORK_MODE ? '' : value);
            }}
          >
            <SelectTrigger
              id={`${ID_PREFIX}${InquiryField.WorkMode}`}
              icon={MapPin}
              placeholder={t('workModes.none')}
            />
            <SelectContent>
              <SelectItem value={NO_WORK_MODE}>
                {t('workModes.none')}
              </SelectItem>
              {Object.values(WorkMode).map(mode => {
                return (
                  <SelectItem key={mode} value={mode}>
                    {t(`workModes.${mode}`)}
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
        </Field>
        <Field name={InquiryField.Compensation}>
          <Input
            {...describe(InquiryField.Compensation)}
            icon={Banknote}
            maxLength={MAX_LENGTH[InquiryField.Compensation]}
          />
        </Field>
        <Field name={InquiryField.File} error={errors.file} isWide>
          <FileInput
            {...describe(InquiryField.File)}
            accept=".pdf,.docx"
            prompt={t('filePrompt')}
            hint={t('fileHint')}
            removeLabel={t('removeFile')}
          />
        </Field>
        <Field
          name={InquiryField.Message}
          error={errors.message}
          isRequired
          isWide
        >
          <Textarea
            {...describe(InquiryField.Message)}
            maxLength={MAX_LENGTH[InquiryField.Message]}
            required
          />
        </Field>
      </div>
      <Turnstile key={failedCount} siteKey={turnstileSiteKey} />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="flex-[1_1_13rem] text-muted-foreground text-sm">
          {t('privacy')}
        </p>
        <Button
          type="submit"
          size="lg"
          className="w-full sm:w-auto"
          aria-disabled={isPending}
        >
          {isPending && <LoaderCircle className="size-4 animate-spin" />}
          {!isPending && <Send className="size-4" />}
          {isPending ? t('sending') : t('send')}
        </Button>
      </div>
    </form>
  );
};

interface IFieldProps {
  name: InquiryField;
  error?: InquiryError;
  isRequired?: boolean;
  isWide?: boolean;
  children: ReactNode;
}

const Field = ({
  name,
  error,
  isRequired = false,
  isWide = false,
  children
}: IFieldProps) => {
  const t = useTranslations('jdForm');

  return (
    <div
      className={`grid min-w-0 content-start gap-2 ${isWide ? 'sm:col-span-2' : ''}`}
    >
      <Label htmlFor={`${ID_PREFIX}${name}`}>
        {t(`fields.${name}`)}
        {isRequired && <span aria-hidden="true"> *</span>}
      </Label>
      {children}
      {error && (
        <p
          id={`${ID_PREFIX}${name}-error`}
          className="text-destructive text-sm"
        >
          {t(error)}
        </p>
      )}
    </div>
  );
};
