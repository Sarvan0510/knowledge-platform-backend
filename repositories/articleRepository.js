const pool=require("../config/db");

//create article
exports.createArticle=async(
 title,content,summary,category,tags,authorId
)=>{
 await pool.execute(
  `INSERT INTO articles
  (title,content,summary,category,tags,author_id)
  VALUES (?,?,?,?,?,?)`,
  [title,content,summary,category,tags,authorId]
 );
};

//get all articles
exports.getAllArticles=async(limit,offset)=>{
 const[rows]=await pool.execute(
  `SELECT a.*,u.username
   FROM articles a
   JOIN users u ON a.author_id=u.id
   ORDER BY a.created_at DESC
   LIMIT ${limit} OFFSET ${offset}`
 );
 return rows;
};

//get article by id
exports.getArticleById=async(id)=>{
 const [rows]=await pool.execute(
  `SELECT a.*,u.username
   FROM articles a
   JOIN users u
   ON a.author_id=u.id
   WHERE a.id=?`,
  [id]
 );
 return rows[0];
};

//update article
exports.updateArticle=async(
 id,title,content,category,tags,userId
)=>{
 const summary=content.substring(0,150);

 const[result]=await pool.execute(
  `UPDATE articles
   SET title=?,content=?,summary=?,category=?,tags=?
   WHERE id=? AND author_id=?`,
  [title,content,summary,category,tags,id,userId]
 );

 return result;
};

//delete article
exports.deleteArticle=async(id,userId)=>{
 const[result]=await pool.execute(
  "DELETE FROM articles WHERE id=? AND author_id=?",
  [id,userId]
 );
 return result;
};

//search articles
exports.searchArticles=async(keyword)=>{
 const [rows]=await pool.execute(
  `SELECT a.*,u.username
   FROM articles a
   JOIN users u ON a.author_id=u.id
   WHERE title LIKE ?
   OR content LIKE ?
   OR category LIKE ?
   OR tags LIKE ?
   ORDER BY created_at DESC`,
  [`%${keyword}%`,`%${keyword}%`,
   `%${keyword}%`,`%${keyword}%`]
 );
 return rows;
};

//get articles by user
exports.getUserArticles=async(userId)=>{
 const[rows]=await pool.execute(
  `SELECT * FROM articles
   WHERE author_id=?
   ORDER BY created_at DESC`,
  [userId]
 );
 return rows;
};