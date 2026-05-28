import { Component, OnInit } from '@angular/core';
import { Itodos } from '../../models/todo';
import { SnackBarService } from '../../servies/snack-bar.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {
    todosArr: Array<Itodos> = [
    {
      todoItem: 'JavaScript',
      todoId: '123'
    },
    {
      todoItem: 'TypeScript',
      todoId: '124'
    },
    {
      todoItem: 'SASS',
      todoId: '125'
    }
  ]

  geteditObj !: Itodos
  constructor(
    private _matsnackbar : SnackBarService

  ) { }

  ngOnInit(): void {
  }

   getnewtodo(obj: Itodos){
    this.todosArr.unshift(obj)
    this._matsnackbar.opensnackBar(`The todo Item with id ${obj.todoId} is added successfully !!!`)
  }

  geteditobj(obj: Itodos){
    this.geteditObj = obj
  }

  getupadatedObj(obj: Itodos){
    let getIndex = this.todosArr.findIndex(t => t.todoId === obj.todoId)
    this.todosArr[getIndex] = obj
    this._matsnackbar.opensnackBar(`The todo Item with id ${obj.todoId} is updated successfully !!!`)

  }

    getId(id: string){
    let getIndex = this.todosArr.findIndex(t => t.todoId === id)
    this.todosArr.splice(getIndex, 1)
    this._matsnackbar.opensnackBar(`The todo Item with id ${id} is removed successfully !!!`)
  }

}


