import { ValidationErrors } from "@angular/forms";

export class FormUtils {

    static namePattern = '([a-zA-Z]+) ([a-zA-Z]+)';
    static emailPattern = '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$';
    static notOnlySpacesPattern = '^[a-zA-Z0-9]+$';
    static slugPattern = '^[a-z0-9_]+(?:-[a-z0-9_]+)*$';

    static getTextError(errors: ValidationErrors) {

        for (const key of Object.keys(errors)) {
            switch (key) {
            case 'required':
                return 'Field is required.';
    
            case 'minlength':
                return `Minimum of ${errors['minlength'].requiredLength} characters.`;
    
            case 'min':
                return `Minimum value of ${errors['min'].min}.`;
    
            case 'email':
                return `The value entered is not an e-mail.`;
    
            case 'emailTaken':
                return `The e-mail is already being used by another user.`;
    
            case 'pattern':
                if (errors['pattern'].requiredPattern === FormUtils.emailPattern) {
                return 'The value entered does not look like an email.';
                }
    
                return 'Pattern error against regular expression.';
    
            default:
                return `Uncontrolled validation error ${key}.`;
            }
        }
  
      return null;
    }
}