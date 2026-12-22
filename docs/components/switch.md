# Switch

Figma: component `Switch` on page `↳ Switch` · spec: `tokens/figma/components/switch.json` · code: `src/components/Switch/`

## Import

```tsx
import { Switch } from 'ds-zoka'
```

## Props

| Prop | Type / default |
|---|---|
| `label` | ReactNode |
| `description` | ReactNode |
| `checked` | boolean |
| `defaultChecked` | boolean |
| `disabled` | boolean |
| `onChange` | ChangeEventHandler (applies at once, no submit) |

## Example

```tsx
<Switch label="Email notifications" description="A summary every Monday" defaultChecked onChange={toggle} />
```

## When to use

Use the Switch to turn a single setting on or off when the change applies at once, without a form to submit: notifications, dark mode, a feature to enable. The label names the setting; the switch shows its state.

When the choice is sent with a form and a submit button, use the Checkbox. To choose between two values or more, use the Radio button.

## Orientation

- **Label on the right** — The switch sits before its label, aligned on the first line; a description fits under the label. The switch and the label form a single clickable area.
- **Settings list** — In a list of settings, stack the switches vertically, one setting per line, with the same gap between rows.
- **Immediate effect** — The new state applies as soon as the switch moves. If the change takes time, keep the switch in place and confirm the result with a message.

## Do and don’t

| Do | Don’t |
|---|---|
| **Apply the change at once** — The setting takes effect as soon as it is switched; no save button is needed. | **Wait for a submit button** — A switch suggests an immediate effect. In a form sent with a button, use the Checkbox. |
| **Name the setting in the label** — The label says what is turned on or off; the switch shows the state. | **Describe the action in the label** — With “Turn off dark mode”, users cannot tell what the on position means. |
| **Keep one setting per switch** — One setting, two states: on and off. | **Choose between two values** — Monthly or Yearly is a choice, not an on/off state. Use the Radio button. |

## Notes (from the Figma design-token board)

| Topic | Observation | Why | Next step |
|---|---|---|---|
| Contrast | Off track 4.7:1 on white, 4.4:1 on black; the thumb 4.7:1 on it. On track 4.6:1 in Boreal, 3.8 to 5.5:1 in Sylva. Disabled is exempt. | A switch must reach 3:1. | Everything passes. |
| Hover in Dark | Off track on hover: background/neutral/bold is neutral/300 in Dark, so the white thumb reaches only 1.5:1 on it. | Hover is short and the thumb position stays readable. | Keep, or add a hover token for the off track if needed. |
| Accessibility | The switch and its label form a single clickable area. | A 36 × 20 px track alone is below the touch target size. | In code: button role="switch" with aria-checked, linked to its label; the clickable row is at least 44 px high on mobile; an aria-label when there is no visible label. |
| Brand shape | Track and thumb radii come from the brand: rounded in Boreal, square in Sylva. | The brand collection alone changes the look. | Keep as is. |
| No error state | The switch has no error status. | It applies at once, so there is nothing to validate. | Keep switches out of forms with a submit button. |
