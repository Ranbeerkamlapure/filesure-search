import * as Select from '@radix-ui/react-select'
import { Check, ChevronDown, ChevronUp, CircleDot, MapPin } from 'lucide-react'

type Props = {
  label: 'State' | 'Status' | 'Rows per page'
  value: string
  options: string[]
  onChange: (value: string) => void
}

export function DirectorySelect({ label, value, options, onChange }: Props) {
  const all = label === 'State' ? 'All states' : label === 'Status' ? 'All statuses' : null
  const choices = all ? [all, ...options] : options
  const current = value || all

  return <Select.Root value={current ?? ''} onValueChange={next => onChange(next === all ? '' : next)}>
    <Select.Trigger className={'picker' + (all ? '' : ' page-size')} aria-label={label}
      data-filtered={!!all && !!value}>
      {label === 'State' && <MapPin size={17} aria-hidden />}
      {label === 'Status' && (value
        ? <span className="status-dot" data-status={value} aria-hidden />
        : <CircleDot size={17} aria-hidden />)}
      <Select.Value />
      <Select.Icon className="picker-arrow"><ChevronDown size={16} /></Select.Icon>
    </Select.Trigger>
    <Select.Portal>
      <Select.Content className={'picker-menu' + (all ? '' : ' size-menu')} position="popper"
        align={label === 'Status' ? 'end' : 'start'} sideOffset={6} collisionPadding={10} aria-label={label}>
        <Select.ScrollUpButton className="picker-scroll"><ChevronUp size={16} /></Select.ScrollUpButton>
        <Select.Viewport className="picker-list">
          {choices.map(choice => (
            <Select.Item key={choice} value={choice} className="picker-option" data-all={choice === all}>
              {label === 'Status' && choice !== all &&
                <span className="status-dot" data-status={choice} aria-hidden />}
              <Select.ItemText>{choice}</Select.ItemText>
              <Select.ItemIndicator className="picker-check"><Check size={16} strokeWidth={2.5} /></Select.ItemIndicator>
            </Select.Item>
          ))}
        </Select.Viewport>
        <Select.ScrollDownButton className="picker-scroll"><ChevronDown size={16} /></Select.ScrollDownButton>
      </Select.Content>
    </Select.Portal>
  </Select.Root>
}
