import { Component, inject, OnInit } from '@angular/core';
import { RegisterService } from '../../../core/service/auth_service/register-service';
import { Router } from '@angular/router';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register implements OnInit {
  isPasswordVisible: boolean = false;
  isConfirmPasswordVisible: boolean = false;

  togglePasswordVisibility() {
    this.isPasswordVisible = !this.isPasswordVisible;
  }

  toggleConfirmPasswordVisibility() {
    this.isConfirmPasswordVisible = !this.isConfirmPasswordVisible;
  }

  private readonly registerService=inject(RegisterService)
  private readonly router=inject(Router)

  registerForm!:FormGroup
  
  ngOnInit(): void {
    this.initForm()
  }
  initForm():void{
    this.registerForm=new FormGroup(
      {
       name: new FormControl("", [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(20),
      ]),
      email: new FormControl("", [Validators.required, Validators.email]),
      password: new FormControl("", [
        Validators.required,
        Validators.pattern(/^[A-Z](?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&]).{7,}$/),
      ]),
      rePassword: new FormControl("", [Validators.required, Validators.pattern(/^[A-Z](?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&]).{7,}$/)]),
      dateOfBirth: new FormControl("",[Validators.required]),
      gender: new FormControl("",[Validators.required])
    },{validators:this.confirmPassword}
    )
  }
   confirmPassword(group:AbstractControl){
    let password=group.get('password')?.value
    let repassword=group.get('rePassword')?.value

    if(password=== repassword){
      return null;
    }else{
      return { mismatch: true }
    }
  }

  submitform():void{

    // this.registerService.registerUserData(this.registerForm.valid).subscribe({
    //   next:(res)=>{
    //     console.log(res);
        
    //   },
    //   error:(err)=>{
    //     console.log(err);
        
    //   }
    // })

    if(this.registerForm.valid){
      this.registerService.registerUserData(this.registerForm.value).subscribe({
        next:(res)=>{
         if(res.message==='success'){
            console.log(res)
            this.router.navigate(['/login'])
         }

          

        },
        error:(err)=>{
          console.log(err)
        }
      })
    }
  

  }
 








}
