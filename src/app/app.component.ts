import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { WeatherServiceService } from './weather-service.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,FormsModule,CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'WeatherHourApp';
  city:string="";
  weatherresponse?:any;
  hourresponse?:any;
  time:any;
  history:string[]=["Chennai","Madurai","Trichy","Ooty","karur"];
  icon:any;

constructor(private weatherservice: WeatherServiceService)
{

}

getdata(){
  this.history.shift();
  this.history.push(this.city);
 this.weatherservice.fetch_weatherdata(this.city)
 .subscribe
 (data=>{
  this.weatherresponse=this.weatherservice.format_weatherdata(data);
  this.weatherservice.fetch_Hourdata(this.weatherresponse.lat,this.weatherresponse.lon)
 .subscribe
 (data=>
  {
   this.hourresponse = this.weatherservice.format_Hourdata(data);
   console.log(this.weatherresponse);
   console.log(this.hourresponse);
   this.time= this.weatherservice.getlocalTime(this.weatherresponse.dt,this.hourresponse.timezone,"cccc, dd LLL yyyy | hh:mm a");
  }
 );
});
}

getdatas(city:string){
  this.city="";
  this.weatherservice.fetch_weatherdata(city)
  .subscribe
  (data=>{
   this.weatherresponse=this.weatherservice.format_weatherdata(data);
   this.weatherservice.fetch_Hourdata(this.weatherresponse.lat,this.weatherresponse.lon)
  .subscribe
  (data=>
   {
    this.hourresponse = this.weatherservice.format_Hourdata(data);
    console.log(this.weatherresponse);
    console.log(this.hourresponse);
    this.icon=this.weatherservice.geticonfromcode(this.weatherresponse.icon);
    console.log(this.icon);
    this.time= this.weatherservice.getlocalTime(this.weatherresponse.dt,this.hourresponse.timezone,"cccc, dd LLL yyyy | hh:mm a");
   }
  );
 });
 }

 geticon(code:any)
 {
  return this.weatherservice.geticonfromcodes(code);
 }
  
 
}


