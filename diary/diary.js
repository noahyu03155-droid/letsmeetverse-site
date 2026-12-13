(() => {
 const archive=document.querySelector('#archive'), topic=document.querySelector('#topic');
 const url=new URL(location.href), tag=url.searchParams.get('tag');
 if(tag && [...topic.options].some(o=>o.value===tag)){topic.value=tag;archive.open=true}
 const filter=()=>{
   let count=0;
   for(const post of archive.querySelectorAll('article')){
     post.hidden=topic.value!=='all'&&!post.dataset.topics.split(' ').includes(topic.value);
     if(!post.hidden)count++;
   }
   document.getElementById('empty').hidden=count>0;
 };
 topic.addEventListener('change',()=>{
   filter();
   if(topic.value==='all')url.searchParams.delete('tag');else url.searchParams.set('tag',topic.value);
   history.replaceState(null,'',url);
 });
 filter();
})();
