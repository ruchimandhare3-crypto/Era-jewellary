import { Component, OnInit } from '@angular/core';
import { RegisterService } from '../services/register.service';
import { CommonModule } from '@angular/common';
import { Register } from '../models/register';

@Component({
  selector: 'app-vieworder',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vieworder.component.html',
  styleUrl: './vieworder.component.css'
})
export class VieworderComponent implements OnInit {
rarr:Register[]=[]
loading:boolean=true;
error:string='';

constructor(private rs:RegisterService)
{

}
ngOnInit(): void {
  this.rs.getallemps().subscribe({
    next: (data)=>{
      console.log('Received data:', data);
      if (data && data.length>0) {
        console.log('First register:', data[0]);
        this.rarr=data
      }
      this.loading=false
    },
    error: (err)=>{
      console.error('Error fetching register data:', err);
      this.error='Failed to load register data'
      this.loading=false
    }
  })
}
}
