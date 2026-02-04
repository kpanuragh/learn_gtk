//if system have multiple gtk version need to set your prefered version for Gtk

imports.gi.versions.Gtk = '4.0'
// Import Gtk Object from gi
const Gtk = imports.gi.Gtk
//Intialize the Gtk Application with Unique name
let app = new Gtk.Application({ application_id:'in.iamanuragh.helloworld' });
app.connect('activate' ,()=>{
  let win = new Gtk.ApplicationWindow({application: app});
  win.set_default_size(200,200);
  let btn = new Gtk.Button({label: 'Hello World'});
  btn.connect('clicked',()=>{
    win.close();
  });
  win.set_child(btn);
  win.present();
});
app.run([]);

