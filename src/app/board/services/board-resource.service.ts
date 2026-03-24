import { inject, Injectable, signal } from '@angular/core';
import { BoardStateService } from './board-state.service';
import { rxResource } from '@angular/core/rxjs-interop';

@Injectable({
  providedIn: 'root'
})
export class BoardResourceService {

  private boardStateService = inject(BoardStateService);

  idProject = signal<number>(null);

  columnsResource = rxResource({
    request: () => ({
      idProject: this.idProject()
    }),
    loader: ({request}) => {
      return this.boardStateService.getColumns(request.idProject);
    }
  })

  reload(){
    this.columnsResource.reload();
  }

}
