import { ChangeDetectionStrategy, Component, computed, input, linkedSignal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-pagination',
  imports: [RouterLink],
  templateUrl: './pagination.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaginationComponent{

  pages = input(0);
  currentPage = input<number>(1);

  activatePage = linkedSignal(this.currentPage);

  getPagesList = computed(() => {

    const totalPages = this.pages();
    const current = this.activatePage();
    const maxButtons = 10;

    let startPage = Math.max(current - Math.floor(maxButtons / 2), 1);
    let endPage = startPage + maxButtons - 1;

    if(endPage > totalPages){
      endPage = totalPages;
      startPage = Math.max(endPage - maxButtons + 1, 1);
    }

    return Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i);

  })

}
