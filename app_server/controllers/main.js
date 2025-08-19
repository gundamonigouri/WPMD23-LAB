const index=(req,res)=>{
  res.render('index', { title: 'EVENZA' ,
    Tagline: 'Welcome to EVENZA',
    name:'G.Gouri',
    rollno:'23EG10723'
  });
};
module.exports = {
  index
};  
