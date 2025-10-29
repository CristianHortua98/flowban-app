import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

export function passwordMatchValidator(pass1: string, pass2: string): ValidatorFn{

    return (form: AbstractControl): ValidationErrors | null => {

        const password = form.get(pass1);
        const password2 = form.get(pass2);

        if(!password || !password2){
            return null;
        }

        if(password.value !== password2.value){

            password2.setErrors({notEquals: true});
            return {notEquals: true};

        }else{

            if(password2.hasError('notEquals')){
                password2.setErrors(null);
            }

            return null;

        }

    }

}