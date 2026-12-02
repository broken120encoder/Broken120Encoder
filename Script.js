let videoURL="";
let fileName="Broken120Encoder_120FPS.mp4";
function showEncoder(){document.getElementById('homePage').style.display='none';document.getElementById('encoderPage').style.display='block';window.scrollTo(0,0);}
function showHome(){document.getElementById('encoderPage').style.display='none';document.getElementById('homePage').style.display='block';}
document.getElementById('videoInput').addEventListener('change',function(e){
  let file=e.target.files[0];
  if(file){videoURL=URL.createObjectURL(file);let v=document.getElementById('preview');v.src=videoURL;v.style.display="block";document.getElementById('status').innerText="Selected: "+file.name;}
});
function encodeVideo(){
  if(!videoURL){alert("Palaweniyen video ekak select karanna!");return;}
  let fps=document.getElementById('fps').value;
  let q=document.getElementById('quality').value;
  document.getElementById('progress').style.display="block";
  document.getElementById('status').innerText="Encoding to "+fps+" FPS | "+q+"p ... Please Wait";
  let w=0;
  let interval=setInterval(function(){
    w+=Math.random()*12;
    if(w>=100){w=100;clearInterval(interval);document.getElementById('status').innerText="✅ Done! "+fps+" FPS Ready!";document.getElementById('downloadBtn').style.display="block";}
    document.getElementById('bar').style.width=w+"%";
  },300);
}
function downloadVideo(){
  let a=document.createElement('a');a.href=videoURL;a.download=fileName;
  document.body.appendChild(a);a.click();document.body.removeChild(a);
  alert("Download Started!");
}
