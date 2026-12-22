import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react';
import './Switch.css';

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Figma `show-label` + `label` (show-label=false → pass nothing and give an aria-label) */
  label?: ReactNode;
  /** Figma `show-description` + `description` */
  description?: ReactNode;
}

/**
 * Switch — Figma "Switch" (page ↳ Switch). Turns one setting on or off, with an immediate effect. No error state.
 * Control `_Switch control`: track size/lg × size/2xs, padding/3xs, radius/xl (brand); thumb size/3xs, radius/lg,
 * background/static/light/base + shadow/xs. Off track background/neutral/base (hover bold), on track background/brand/base
 * (hover bold), disabled background/neutral/soft, focus focus-ring/brand. Text: gap/sm after the control, label sm/medium,
 * description sm/regular, gap/3xs.
 */
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch({ label, description, disabled, className, id, ...rest }, ref) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const descId = description ? `${inputId}-description` : undefined;
  return (
    <label className={['zk-switch', className ?? ''].join(' ').trim()} data-disabled={disabled || undefined} htmlFor={inputId}>
      <span className="zk-switch__control">
        <input ref={ref} id={inputId} type="checkbox" role="switch" className="zk-switch__input" disabled={disabled} aria-describedby={descId} {...rest} />
        <span className="zk-switch__track" aria-hidden="true">
          <span className="zk-switch__thumb" />
        </span>
      </span>
      {(label || description) && (
        <span className="zk-switch__text">
          {label && <span className="zk-switch__label">{label}</span>}
          {description && <span className="zk-switch__description" id={descId}>{description}</span>}
        </span>
      )}
    </label>
  );
});
