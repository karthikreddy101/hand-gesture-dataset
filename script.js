/* IMAGE PREVIEW */

const imageInput =
document.getElementById("imageInput");

const previewImage =
document.getElementById("previewImage");

const predictBtn =
document.getElementById("predictBtn");

const result =
document.getElementById("result");

/* SHOW IMAGE */

imageInput.addEventListener("change",(e) => {

  const file = e.target.files[0];

  if(file){

    const reader = new FileReader();

    reader.onload = function(event){

      previewImage.src =
      event.target.result;

      previewImage.style.display =
      "block";

    };

    reader.readAsDataURL(file);

  }

});

/* PREDICTION */

predictBtn.addEventListener("click",() => {

  if(!previewImage.src){

    result.innerHTML =
    "Please Upload an Image";

    result.style.color =
    "#ff1744";

    return;

  }

  /* RANDOM GESTURE SIMULATION */

  const gestures = [

    "👍 Thumbs Up",

    "✌ Victory Sign",

    "👋 Wave Gesture",

    "👌 OK Gesture",

    "✊ Fist Gesture"

  ];

  const randomGesture =

    gestures[
      Math.floor(
        Math.random() *
        gestures.length
      )
    ];

  result.innerHTML =
  randomGesture;

  result.style.color =
  "#00e5ff";

});

/* GESTURE DATASET */

new Chart(

  document.getElementById("gestureChart"),

  {

    type:"bar",

    data:{

      labels:[
        "Thumbs Up",
        "Victory",
        "Wave",
        "OK",
        "Fist"
      ],

      datasets:[{

        label:"Images",

        data:[
          3000,
          2800,
          3200,
          2600,
          3400
        ],

        backgroundColor:[
          "#ff1744",
          "#00c853",
          "#2196f3",
          "#ff9800",
          "#7c4dff"
        ],

        borderRadius:10

      }]

    }

  }

);

/* ACCURACY CHART */

new Chart(

  document.getElementById("accuracyChart"),

  {

    type:"doughnut",

    data:{

      labels:[
        "Accuracy",
        "Error"
      ],

      datasets:[{

        data:[96,4],

        backgroundColor:[
          "#00c853",
          "#ff1744"
        ]

      }]

    }

  }

);