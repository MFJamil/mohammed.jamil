import 'react';

declare module 'react' {
    interface HTMLAttributes<T> {
        placeholder?: string | undefined;
        onPointerEnterCapture?: React.PointerEventHandler<T> | undefined;
        onPointerLeaveCapture?: React.PointerEventHandler<T> | undefined;
    }
}