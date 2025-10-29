import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  success(message: string, title: string = 'Success'){

    Swal.fire({
      title: title,
      text: message,
      icon: 'success',
      confirmButtonColor: '#00a96e'
    });

  }

  error(message: string, title: string = 'Error'){

    Swal.fire({
      title: title,
      text: message,
      icon: 'error',
      confirmButtonColor: '#ff5861'
    });

  }

  info(message: string, title: string = 'Info'){

    Swal.fire({
      title: title,
      text: message,
      icon: 'info',
      confirmButtonColor: '#00b5ff'
    });

  }

  warning(message: string, title: string = 'Warning'){

    Swal.fire({
      title: title,
      text: message,
      icon: 'warning',
      confirmButtonColor: '#ffbe00'
    });

  }

}
