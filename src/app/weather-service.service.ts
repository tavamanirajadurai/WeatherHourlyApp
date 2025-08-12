import { EventEmitter, Injectable, Output } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {DateTime} from 'luxon'
import { weather } from './weather';

@Injectable({
  providedIn: 'root'
})
export class WeatherServiceService {
  BASE_URL : string = "https://api.openweathermap.org/data/"
  API_KEY : string = "d0d52f99fb5913b46c419fa419008060";
  formatted_response:any;
  constructor(private http : HttpClient) { }

  fetch_weatherdata(query:any)
  {
    const param = {q:query,appid:this.API_KEY}
    return this.http.get<weather>(this.BASE_URL+"2.5/weather?",{params:param});
  }
  fetch_Hourdata(lat:any,lon:any)
  {
    const param = {lat:lat,lon:lon,exclude:'current,minutely,alerts',units:'metric',appid:this.API_KEY}
    return this.http.get<weather>(this.BASE_URL+"3.0/onecall?",{params:param});
  }
  format_weatherdata(data:weather)
  { 
    const{
     coord:{lat,lon},
     main : {temp,feels_like,temp_min,temp_max,humidity},
     name,
     dt,
     sys:{country,sunrise,sunset},
     weather,
     wind:{speed}
    }=data;

    const{
    main:details,
    icon
    }=weather[0];

    this.formatted_response = {lat,lon,temp,feels_like,temp_min,temp_max,humidity,name,dt,country,sunrise,sunset,weather,speed,details,icon}
    return this.formatted_response
  }
  format_Hourdata(data:any)
  {
    let{timezone,daily,hourly}=data;

    daily=daily.slice(1,6).map(
    (d:
      {
        dt:any;
        temp:{day:any};
        weather:{icon:any}[];

      }
    )=>{
      return {
        title:this.getlocalTime(d.dt,timezone,'cccc'),
        temp:d.temp.day,
        icon:d.weather[0].icon
      }
    });

    hourly=hourly.slice(1,6).map(
      (h:
        {
          dt:any;
          temp:{day:any};
          weather:{icon:any}[];
  
        }
      )=>{
        return {
          title:this.getlocalTime(h.dt,timezone,'hh:mm a'),
          temp:h.temp.day,
          icon:h.weather[0].icon
        }
      });
  return {daily,hourly,timezone}
  }

  geticonfromcode(code:any)
  {
    return "http://openweathermap.org/img/wn/"+code+"@2x.png"
  }
  geticonfromcodes(code:any)
  {
    return "http://openweathermap.org/img/wn/"+code+".png"
  }
  getlocalTime(sec:any,zone:any,format:any)
  {
   return DateTime.fromSeconds(sec).setZone(zone).toFormat(format);
  }
  
}
