import type { HTMLAttributes, ReactNode } from 'react';
import { Icon, type IconName } from '../../icons/Icon';
import { Button } from '../Button/Button';
import { statusIcon, type Status } from '../../lib/status';
import './Alert.css';

export interface AlertAction { label: string; onClick?: () => void }

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma `title` */
  title: ReactNode;
  /** Figma `show-description` + `description` */
  description?: ReactNode;
  /** Figma `status` — default "information" */
  status?: Status;
  /** Figma `filled` — true: tinted background; false: extra-subtle background + border + shadow/xs, icon in a tinted tile */
  filled?: boolean;
  /** Figma `compact` — one line: icon, title, actions and close; no description. Default false */
  compact?: boolean;
  /** Figma `show-icon` — default true */
  showIcon?: boolean;
  /** Override the status icon */
  icon?: IconName;
  /** Figma `show-actions` — ghost xs brand buttons (label flush left) */
  actions?: AlertAction[];
  /** Figma `show-close` — renders the X and calls onClose */
  onClose?: () => void;
  /** Fill the container width (Figma instances set to Fill). Default width is 400 px like the component. */
  fullWidth?: boolean;
}

/**
 * Alert — Figma "Alert" (page ↳ Alert). Page / section feedback that stays until the user acts or dismisses it.
 * compact: pad xs xs xs md, gap sm, one line, system subtlest background + subtler border (filled) · filled=false: icon in a size/md tile, radius/md, system subtlest.
 * Root: pad lg, gap md, radius/lg · Icon 20 px icon/system/{status}/bold · Title sm/semi-bold · Description sm/regular text/neutral/base.
 */
export function Alert({ title, description, status = 'information', filled = true, compact = false, showIcon = true, icon, actions, onClose, fullWidth, className, ...rest }: AlertProps) {
  const iconEl = <Icon name={icon ?? statusIcon[status]} fill={!icon} size="2xs" weight="medium" className="zk-alert__icon" />;
  return (
    <div className={['zk-alert', fullWidth ? 'zk-alert--full' : '', className ?? ''].join(' ').trim()} data-status={status} data-filled={filled} data-compact={compact} role={status === 'error' ? 'alert' : 'status'} {...rest}>
      {showIcon && (filled || compact ? iconEl : <span className="zk-alert__tile">{iconEl}</span>)}
      <div className="zk-alert__content">
        <div className="zk-alert__text">
          <div className="zk-alert__title">{title}</div>
          {description && !compact && <div className="zk-alert__description">{description}</div>}
        </div>
        {actions && actions.length > 0 && (
          <div className="zk-alert__actions">
            {actions.map((a) => (
              <Button key={a.label} label={a.label} type="brand" variant="ghost" size="xs" className="zk-alert__action" onClick={a.onClick} />
            ))}
          </div>
        )}
      </div>
      {onClose && (
        <button type="button" className="zk-alert__close" aria-label="Close" onClick={onClose}>
          <Icon name="X" size="3xs" weight="medium" />
        </button>
      )}
    </div>
  );
}
