import React, { FC, useState } from 'react'
import { Select, SelectOption } from './Select'
interface ISelect {
	options: SelectOption[]
	multiple?: boolean
}
export const SelectUi: FC<ISelect> = ({ options, multiple, }) => {
    const [value, setValue] = useState<SelectOption | undefined>(options[0])
    const [value1, setValue1] = useState<SelectOption[]>([options[0]])
    if (multiple) {
        return (
            <Select
                options={options}
                onChange={(o) => setValue1(o)}
                value={value1}
                multiple
            />
        )
    }
    return (
        <Select options={options} onChange={(o) => setValue(o)} value={value} />
    )
}
