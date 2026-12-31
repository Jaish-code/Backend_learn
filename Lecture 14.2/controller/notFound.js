exports.notFound = (req,res)=>{
    res.status(404).render('page404', {pageTitle: '404 Page not found',currentPage:'404error'});
};