import React, { useRef, useState } from 'react'
import ImperativeBox from './ImperativeBox'
const ImperativeExample = () => {
    const [open, setOpen] = useState<boolean>(false)
    const boxRef = useRef() as React.MutableRefObject<any>

    return (
        <div>
            <button onClick={() => setOpen(true)}>Open Imperative box</button>
            <button onClick={() => boxRef?.current?.focusCloseBtn()}>
				focus close btn
            </button>
            {open && (
                <ImperativeBox ref={boxRef} onClose={() => setOpen(false)} />
            )}
        </div>
    )
}

export default ImperativeExample
