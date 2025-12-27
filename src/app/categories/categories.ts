import { Component, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms'
import { Category } from '../services/category';
import { CategoryI, CategoryRes } from '../models/category-i';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
// import { NgIf, NgClass } from "../../../node_modules/@angular/common/common_module.d";
@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [FormsModule, CommonModule,],
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories {

  // @ViewChild('categoryForm') categoryForm!: NgForm;
  categoryRes !: CategoryRes[] | []

  categoryData : CategoryI = {
    category: ''
  }

  isEditMode : boolean = false;
  categoryId !: string;

  constructor(private categoryService : Category, private toaster : ToastrService){
    
  }

  ngOnInit() :void{
    this.categoryService.getAllCategories().subscribe(res =>{
      this.categoryRes = res;
      console.log(res)
    });
    // console.log("hi")
    
  }
  

  onSubmit(formData:NgForm){
    console.log(formData)
    const payload : CategoryI = {
      category: formData.value.category
    }

    if(this.isEditMode){
      this.categoryService.updateCategory(this.categoryId, payload)
      .then((res)=>{
        this.toaster.success("Category Updated!!")
        formData.reset();
        this.isEditMode = false;
      })
      .catch((error)=>{
        console.log(error)
      })
    }

    else{
      console.log(this.categoryData.category)
    this.categoryService.addCategory(this.categoryData).then( res =>{
      console.log(res)
      this.toaster.success("Category Added")
      // this.categoryForm.resetForm();
      formData.reset();
      // console.log(this.categoryRes)

    })
    .catch(error =>{
      console.error(error)
    })
    }
  }


  //Update
  onEdit(category: CategoryRes){
      console.log(category)
      this.isEditMode = true;
      this.categoryData.category = category.category;
      this.categoryId = category.id;

  }

  //Delete
  onDelete(id: string){
    console.log("delete event")
    this.categoryData.category = '';
    this.categoryService.deleteCategory(id).then((res)=>{
      this.toaster.success("Category Deleted!!")
      this.categoryRes = this.categoryRes.filter(c => c.id !== id);
    
      console.log(res);
    })
    .catch((error)=>{
      this.toaster.error("Something went wrong!!", error)
    })
  }

}
 