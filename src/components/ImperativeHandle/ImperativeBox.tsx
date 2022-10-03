import React, { forwardRef, useRef, useImperativeHandle } from 'react'

interface IImpBox {
	onClose?: () => void
}
const ImperativeBox = (
    { onClose, }: IImpBox,
    ref: React.ForwardedRef<any>
): JSX.Element => {
    const closeRef = useRef() as React.MutableRefObject<HTMLButtonElement>
    const denyRef = useRef() as React.MutableRefObject<HTMLButtonElement>
    const confirmRef = useRef() as React.MutableRefObject<HTMLButtonElement>

    useImperativeHandle(ref, () => ({
        focusCloseBtn: () => closeRef.current?.focus(),
        focusDenyBtn: () => denyRef.current?.focus(),
        focusConfirmBtn: () => confirmRef?.current?.focus(),
    }))
    return (
        <div ref={ref}>
            <span>ImperativeBox</span>
            <button ref={closeRef} onClick={onClose}>
				hide this! &times;
            </button>
        </div>
    )
}

export default forwardRef(ImperativeBox)
