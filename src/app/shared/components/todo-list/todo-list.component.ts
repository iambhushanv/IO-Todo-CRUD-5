import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodos } from '../../models/todo';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from './get-confirm/get-confirm.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
 @Input() gettodos !: Array<Itodos>
 @Output() emitedittodo : EventEmitter<Itodos> = new EventEmitter<Itodos>()
  @Output() emitid : EventEmitter<string>  = new EventEmitter<string>()

  constructor(
    private _matdialog : MatDialog
  ) { }

  ngOnInit(): void {
  }

  trackByFun(index: number, todo : Itodos){
    return todo.todoId
  }


  onEdit(obj : Itodos){
    this.emitedittodo.emit(obj)
  }

   onRemove(id: string){

    let config = new MatDialogConfig()
    config.width = '350px'
    config.disableClose = true
    config.data = `Are you sure, you want to remove the todo with id ${id} ?`
    let dilRef = this._matdialog.open(GetConfirmComponent, config)
    dilRef.afterClosed().subscribe(confirm => {
      if(confirm){
        this.emitid.emit(id)
      }
    })
  }

}
