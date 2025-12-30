function checkPassword() {
  var input = document.getElementById("password").value;

  if (input === "2202") {
    document.querySelector(".password-box").style.display = "none";
    document.querySelector(".content").style.display = "block";
    showCountdown();
  } else {
    document.getElementById("error").innerText = "Wrong password";
  }
}

function showCountdown() {
  var birthday = new Date("2026-01-30");
  var today = new Date();
 var oneDay = 24 * 60 * 60 * 1000;
var daysLeft = Math.ceil((birthday-today) / oneDay);

if (daysLeft > 0) {
   document.getElementById("countdown").innerText=
      daysLeft + "days left";
} else {
 document.getElementById("countdown").innerText=
"Happiesttt birthdayyy piyushiiii"; 
}
}  
  var notes = [
    "Day 31: january has started, and this month is entirely ours",
    "Day 30: ilyy soo soo much babyy you're everything i'll ever need",
    "Day 29: i hope you know that your presence in my life matters more than anything",
    "Day 28:  i feel the safest around you my love ",
    "Day 27: thankyou so much for choosing me, its my greatest blessing ever. ",
    "Day 26: my personal rohit sharma:)",
    "Day 25: i believe in you and i know you're gonna make papa mummy proud ",
    "Day 24: i love how calm you always are with me babee",
    "Day 23: ik the last year was really  hard for us, a lot of fights but js know that i'll always love you ",
    "Day 22: you're my greatest blessing",
    "Day 21: our love is stronger than you can think",
    "Day 20: one day we'll be married and all these days would be our best memories",
    "Day 19: even the tiniest time spent with you feels so beautiful, my jaanuu",
    "Day 18: your presence brings me the warmth i always wanted",
    "Day 17: thankyou for never loosing your calm with  me",
    "Day 16: i loveyou more and more every dayyy",
    "Day 15:  15 days to goo lessgooo babyyyyyyyyyyyyyyyyy",
    "Day 14: my cutieeeeeeeeee, i love you soo soo much",
    "Day 13: you are my virat kohli , and i'll be your anushka sharma for life ",
    "Day 12: i hope you know i'm really proud of you my love",
    "Day 11: my favourite hottest cricketer",
    "Day 10: itna dreamy relationship hai na apna fr",
    "Day 9:  im gonna marry youu myy loveeeee",
    "Day 8:  i can ignore anyone for you babe",
    "Day 7: ik i have hurt you so many times in the past but i'm gonna change myself 100 times if its meant for you ",
    "Day 6: only a few daysss left yayyy",
    "Day 5: i love you more than anything piyushhhhh",
    "Day 4: i cant express all of my love for you in words. and you'll never know how much i really love you babe",
    "Day 3: its either you or no one, for me",
    "Day 2: tumhare chotu chotu efforts itne matter karte hai na mere liye jaanuuuu ilyyy",
    "Day 1: tomorrow is your birthday and our 4th anniversary ilyy yaarrrrrrrrrrr"
  ];

  if (daysLeft > 0 && daysLeft <=31) {
document.getElementById("note").innerText =
note[ 31- daysLeft];   
  }
}