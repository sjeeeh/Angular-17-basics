import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  districts=[
    {
      id:1,
      title:"Trivandrum",
      image:""
    },
    {
      id:2,
      title:"Kollam",
      image:""
    },
    {
      id:3,
      title:"Pathanamthitta",
      image:""
    }
  ]

}


