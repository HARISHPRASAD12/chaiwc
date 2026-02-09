import { Timestamp } from 'bson';
import mongoose from 'mongoose';
import { subTodo } from './sub_todo.model';

const todoSchema = new mongoose.Schema({
  content:{
    type:String,
    required:true
  },
  Compelete:{
    type:Boolean,
    default:false,
  },
  createdBy:{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  subTodo:[
    {
      type: mongoose.Schema.Types.ObjectId,
      ref:'subTodo',
    }
  ] //Array of subtodo
},{timestamps:true});

export const Todo = mongoose.model('Todo', todoSchema);