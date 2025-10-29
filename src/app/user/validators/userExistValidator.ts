import { AbstractControl, AsyncValidatorFn, ValidationErrors, ValidatorFn, Validators } from "@angular/forms";
import { UserService } from '../services/user.service';
import { catchError, debounceTime, distinctUntilChanged, map, of, switchMap, timer } from "rxjs";

export function userExistValidator(userService: UserService): AsyncValidatorFn{

    return (form: AbstractControl) => {

        if(!form.value){
            return of(null);
        }

        return timer(1000).pipe(
            switchMap(() => 
                userService.getExistUsername(form.value)
                    .pipe(
                        map(resp => (resp ? {userExist: true} : null)),
                        catchError(() => of(null))
                    )
            )
        )


    }

}