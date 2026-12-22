import type { LabelHTMLAttributes, ReactNode } from 'react';
import { Icon } from '../../icons/Icon';
import './Input.css';

/** Label `link`: a text link at the right end of the label row. Give `href` for a page, or `onClick` for a panel. */
export interface LabelLink { label: ReactNode; href?: string; onClick?: () => void }

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  /** Figma `label` */
  children: ReactNode;
  /** Figma `show-required` — adds the brand-coloured "*" */
  required?: boolean;
  /** Figma `show-optional` + `optional` text (default "(Optional)") */
  optional?: boolean | string;
  /** Figma `show-info` — Info icon (filled, 16 px, icon/neutral/subtler); pass the tooltip text as `infoTitle` */
  info?: boolean;
  infoTitle?: string;
  /** Figma `show-link` + `link` — xs/medium text/brand/base, underlined, pushed to the right end of the row */
  link?: LabelLink;
  /** Figma state=disabled */
  disabled?: boolean;
}

/** Label — Figma "Label" (page ↳ Text input): sm/medium text/neutral/strongest, gap/2xs, * text/brand/base, (Optional) sm/regular text/neutral/soft. */
export function Label({ children, required, optional, info, infoTitle, link, disabled, className, ...rest }: LabelProps) {
  const labelEl = (
    <label className={['zk-label', className ?? ''].join(' ').trim()} data-disabled={disabled || undefined} {...rest}>
      <span className="zk-label__text">{children}</span>
      {required && <span className="zk-label__required" aria-hidden="true">*</span>}
      {optional && <span className="zk-label__optional">{typeof optional === 'string' ? optional : '(Optional)'}</span>}
      {info && <Icon name="Info" fill size="3xs" className="zk-label__info" label={infoTitle} />}
    </label>
  );
  if (!link) return labelEl;
  // The link is a sibling of the <label> (a link inside a label would also focus the field).
  return (
    <div className="zk-label-row" data-disabled={disabled || undefined}>
      {labelEl}
      {link.href && !disabled ? (
        <a className="zk-label__link" href={link.href} onClick={link.onClick}>{link.label}</a>
      ) : (
        <button type="button" className="zk-label__link" onClick={link.onClick} disabled={disabled}>{link.label}</button>
      )}
    </div>
  );
}
