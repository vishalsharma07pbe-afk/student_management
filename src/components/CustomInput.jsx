import { forwardRef, useImperativeHandle } from "react";

const CustomInput = forwardRef(function CustomInput(props, ref){
    const inputElementRef = useRef(null);
    useImperativeHandle(ref, ()=>({
        focus(){
            inputElementRef.current.focus();
        },
        clear(){
            inputElementRef.current.value = '';
        },
        select(){
            inputElementRef.current.select();
        }
    }));
    return(
        <input 
            className="custom-input"
            ref={inputElementRef} {...props} 
        />
    )
});

export default CustomInput;