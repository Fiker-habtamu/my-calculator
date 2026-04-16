let btn = $("button");
let all = "";

btn.on("click", (e) => {
  let value = e.target.textContent;
//   display.innerHtml = "|"
  let result;

  if (value == "x") {
    value = "*";
    all += value;
//   $(".display-content").text(all)
  } else if (value == "") {
    value = "/";
    all += value;	
//   $(".display-content").text(all)
  } else if (value == "=") {
    result = eval(all);
	console.log(result);
  $(".display-content").text(result)

  }else if(value == "Ac"){
	all = ""
	result;
  }else if(value == "+/-"){
	all = `(-1)*(${all})`
  }else if(value == "%"){
	value = "/100"
	all += value
  }else {
    all += value;
  }
  if(value == "="){
  $(".display-content").text(result)
  }else{
  $(".display-content").text(all)
  }
});
console.log(eval("(1-2)*(1+2)"))

