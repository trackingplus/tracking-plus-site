
export default function App(){
const services=["GPS Tracking Install","Dash Camera Install","ELD Devices","Tablet Mounts","Fleet Rollouts","Custom Equipment"]
const coverage=["New Orleans","Baton Rouge","Lafayette","Gulfport","Biloxi","Mobile","Pensacola"]
return(
<div className="min-h-screen bg-slate-950 text-white">
<header className="border-b border-white/10">
<div className="max-w-7xl mx-auto flex justify-between items-center p-5">
<div className="flex gap-3 items-center">
<img src="/logo.png" className="h-10"/>
<div>
<div className="font-black text-xl">Tracking Plus</div>
<div className="text-xs text-slate-400">GPS & Camera Installations</div>
</div>
</div>
<div className="flex gap-3">
<a href="tel:5046286900" className="bg-white/10 px-4 py-2 rounded">Dana</a>
<a href="tel:5049153374" className="bg-cyan-400 text-black px-4 py-2 rounded font-bold">Call Chad</a>
</div>
</div>
</header>

<section className="max-w-7xl mx-auto px-6 py-20">
<h1 className="text-5xl font-black max-w-3xl">Fleet GPS and camera installation across the Gulf Coast</h1>
<p className="text-slate-300 mt-6 max-w-xl">Tracking Plus installs GPS trackers, dash cameras, and telematics equipment for fleets across Louisiana, Mississippi, Alabama, and Florida.</p>
<div className="mt-8 flex gap-4">
<a href="#contact" className="bg-cyan-400 text-black px-5 py-3 rounded font-bold">Request Quote</a>
<a href="tel:5049153374" className="border border-white/20 px-5 py-3 rounded">Call Now</a>
</div>
</section>

<section className="max-w-7xl mx-auto px-6 py-16">
<h2 className="text-3xl font-black mb-8">Services</h2>
<div className="grid md:grid-cols-3 gap-6">
{services.map(s=>(<div key={s} className="bg-white/5 border border-white/10 p-6 rounded-xl">{s}</div>))}
</div>
</section>

<section className="max-w-7xl mx-auto px-6 py-16">
<h2 className="text-3xl font-black mb-8">Coverage</h2>
<div className="grid md:grid-cols-4 gap-4">
{coverage.map(c=>(<div key={c} className="bg-slate-900 border border-white/10 p-4 rounded text-center">{c}</div>))}
</div>
</section>

<section id="contact" className="max-w-7xl mx-auto px-6 py-20">
<h2 className="text-3xl font-black mb-6">Request Installation</h2>
<form className="grid gap-4 max-w-xl">
<input placeholder="Company name" className="bg-slate-900 p-3 rounded"/>
<input placeholder="Your name" className="bg-slate-900 p-3 rounded"/>
<input placeholder="Email address" className="bg-slate-900 p-3 rounded"/>
<textarea placeholder="Tell us about your project" className="bg-slate-900 p-3 rounded"/>
<button className="bg-cyan-400 text-black p-3 rounded font-bold">Send Request</button>
</form>
</section>

<footer className="border-t border-white/10 text-center p-6 text-slate-400">
Tracking Plus • GPS Tracking • Dash Cameras • Fleet Installations
</footer>
</div>
)
}
