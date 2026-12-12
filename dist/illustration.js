// A pen-and-ink open book, drawn at device resolution.
function drawBook(canvas) {
  const ctx = canvas.getContext('2d');
  canvas.width = 1000;
  canvas.height = 440;
  ctx.scale(2,2);
  ctx.translate(38,7);
  let seed = 47;
  const rand = () => ((seed = (seed*16807)%2147483647)-1)/2147483646;
  const line = (points, width=.7, color='#35523c') => {
    ctx.strokeStyle=color; ctx.lineWidth=width; ctx.beginPath();
    points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();
  };
  function point(side,u,v) {
    const arc=Math.sin(u*Math.PI);
    return [205 + side*u*(143+47*v) - 23*v + 6*arc,
      47 + 105*v - 33*arc - u*(side===1?15:9) + 5*u*v];
  }
  function page(side,offset,color) {
    const pts=[];
    for(let i=0;i<=60;i++)pts.push(point(side,i/60,0));
    for(let i=0;i<=60;i++)pts.push(point(side,1-i/60,1));
    ctx.fillStyle=color;ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y+offset):ctx.moveTo(x,y+offset));ctx.closePath();ctx.fill();ctx.strokeStyle='#344d39';ctx.lineWidth=.85;ctx.stroke();
  }
  for(let i=0;i<240;i++){
    const x=15+rand()*358, y=162+rand()*12-8*Math.abs((x-184)/184);
    line([[x,y],[x+rand()*19,y-1]],.45,'#98a28d');
  }
  for(const s of [-1,1]){
    page(s,12,'#536b4a');
    for(let j=9;j>=0;j-=1.5)page(s,j,'#e4e7d4');
    for(let row=0;row<28;row++){
      let u=.085+rand()*.03;
      const end=.88-(row%8===7?.27:0);
      while(u<end){const length=.018+rand()*.075;const pts=[];
        for(let j=0;j<8;j++){let [x,y]=point(s,u+length*j/7,.09+row*.029);pts.push([x,y+rand()*.7]);}
        line(pts,.55+rand()*.5);u+=length+.012;
      }
    }
    for(let j=0;j<35;j++){const u=rand()*.08;line([point(s,u,.03),point(s,u,.95)],.3,'#83947a');}
  }
  // A linen ribbon slips between the final leaves.
  ctx.fillStyle='#476247';ctx.beginPath();[[225,146],[235,145],[226,177],[222,172],[216,177]].forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.fill();
}
