import { ChangeDetectionStrategy, Component, output } from '@angular/core';

@Component({
  selector: 'search-input',
  imports: [],
  templateUrl: './search-input.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchInputComponent{

  searchEmit = output<string>();


  onSearch(query: string){

    if(query.length < 0){
      return;
    }

    this.searchEmit.emit(query);

  }

}
