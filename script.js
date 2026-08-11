function generateRoadmap(){

let career =
document.getElementById("career").value;

let roadmap = "";

if(career === "Software Developer"){
roadmap = `
<h3>Software Developer Roadmap</h3>
<ul>
<li>Learn Python</li>
<li>Learn DSA</li>
<li>Learn SQL</li>
<li>Build 3 Projects</li>
<li>Create GitHub Portfolio</li>
<li>Practice Aptitude</li>
<li>Attend Mock Interviews</li>
</ul>`;
}

else if(career === "Data Analyst"){
roadmap = `
<h3>Data Analyst Roadmap</h3>
<ul>
<li>Excel</li>
<li>SQL</li>
<li>Python</li>
<li>Power BI</li>
<li>Statistics</li>
<li>Projects</li>
</ul>`;
}

else{
roadmap = `
<h3>AI Engineer Roadmap</h3>
<ul>
<li>Python</li>
<li>Machine Learning</li>
<li>Deep Learning</li>
<li>TensorFlow</li>
<li>AI Projects</li>
<li>Model Deployment</li>
</ul>`;
}

document.getElementById("result").innerHTML =
roadmap;
}