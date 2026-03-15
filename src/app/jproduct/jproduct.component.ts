import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Jproduct } from '../models/jproduct';
import { JproductService } from '../services/jproduct.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-product',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './jproduct.component.html',
  styleUrl: './jproduct.component.css'
})
export class JproductComponent implements OnInit {
  jproduct: Jproduct = new Jproduct();
  jarr: Jproduct[] = [];
  isSubmitting: boolean = false;               
  statusMessage: string = '';                

  constructor(private ps: JproductService, private router: Router) {
  }

  ngOnInit(): void {
    this.getproduct();
  }

  
  private validate(): boolean {
    if (!this.jproduct.productname || !this.jproduct.productname.toString().trim()) {
      alert('Product name is required');
      return false;
    }
    if (!this.jproduct.price || Number(this.jproduct.price) < 0) {
      alert('Please enter a valid price');
      return false;
    }
    if (!this.jproduct.categories || !this.jproduct.categories.toString().trim()) {
      alert('Category is required');
      return false;
    }
    if (!this.jproduct.subcategorycode || !this.jproduct.subcategorycode.toString().trim()) {
      alert('Sub-Category Code is required');
      return false;
    }
    if (!this.jproduct.description || !this.jproduct.description.toString().trim()) {
      alert('Description is required');
      return false;
    }
    if (!this.jproduct.photo || !this.jproduct.photo.toString().trim()) {
      alert('Photo URL is required');
      return false;
    }
    return true;
  }

  submitdata() {
    if (this.isSubmitting) {
      return; 
    }

    if (!this.validate()) {
      return;
    }

    this.isSubmitting = true;
    this.statusMessage = 'Submitting data...';

    this.ps.addem(this.jproduct).subscribe({
      next: data => {
        if (data != null) {
          this.statusMessage = 'Product added successfully!';
          this.getproduct();             
          this.jproduct = new Jproduct(); 
        } else {
          this.statusMessage = 'Failed to add product. Please try again.';
        }
      },
      error: err => {
        console.error('Add product error:', err);
        this.statusMessage = 'Error adding product. See console for details.';
      },
      complete: () => {
        this.isSubmitting = false;
        
        setTimeout(() => (this.statusMessage = ''), 3000);
      }
    });
  }


delproduct(pid:any)

{
  this.ps.del(pid).subscribe(data=>{
    alert("product deleted")
    this.getproduct()
  })
}
getproduct()
{
  this.ps.getallemps().subscribe(data=>{
      if(data.length>0)
        this.jarr=data
    
})

}
updateproduct(pid:any){
this.router.navigate(["/upproduct",pid])
}
}


