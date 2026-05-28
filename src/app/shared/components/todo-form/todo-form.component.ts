import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Itodos } from '../../models/todo';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit, OnChanges {
  isInEditMode : boolean = false
   @ViewChild('todos')  todos !: NgForm

   @Output() emitnewTodo : EventEmitter<Itodos> = new EventEmitter<Itodos>()
   @Output() emitupadate : EventEmitter<Itodos> = new EventEmitter<Itodos>()
   @Input() editObj !: Itodos
   
  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    let val = changes['editObj'].currentValue
    if(val){
      this.isInEditMode = true
      this.todos.form.patchValue(this.editObj)
    }
  }

   onsubmit(){
    if(this.todos.valid){
      let newTodo : Itodos = {...this.todos.value, todoId : Date.now().toString()}
      this.emitnewTodo.emit(newTodo)
      this.todos.reset()
    }
  }

  onUpdate(){
   if(this.todos.valid){
     let updatedObj : Itodos = {
      ...this.todos.value, todoId : this.editObj.todoId
    }

    this.emitupadate.emit(updatedObj)
      this.todos.reset()
      this.isInEditMode = false
   }
  }

}
