import { Injectable } from '@angular/core';
import { Firestore, collection, addDoc, doc, collectionData, docData, deleteDoc, updateDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { CategoryI, CategoryRes } from '../models/category-i';
@Injectable({
  providedIn: 'root',
})
export class Category {


  categoryCollection: any;

  constructor(private store : Firestore){
    this.categoryCollection = collection(this.store, 'category');
  }
   

  addCategory(data: any){
    // this.store.doc(`category/${docRef.id}/subcategory/${docRef1.id}`).collection('subcategory').add(subcategoryData);
    const ref = collection(this.store, 'category');
    return addDoc(ref, data)
    
  }

  getAllCategories() : Observable<CategoryRes[]>{
    return collectionData(this.categoryCollection, {idField: 'id'}) as Observable<CategoryRes[]>
  }

  getCategory(id: string): Observable<CategoryRes>{
    const categoryDocRef = doc(this.store, `category/${id}`);
    return docData(categoryDocRef, {idField:'id'} ) as Observable<CategoryRes>;
  }

  updateCategory(id:string, data: CategoryI){
    const categoryDocRef = doc(this.store, `category/${id}`)
    return updateDoc(categoryDocRef, {...data})
  }

  deleteCategory(id:string){
    const categoryDocRef = doc(this.store, `category/${id}`);
    return deleteDoc(categoryDocRef)
  }
  
}
