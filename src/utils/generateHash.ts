function generateHash(length: number) {
  let bulk = "qwertyuioplkjhgfdsazxcvbnm0987654321";
  let bulkLen = bulk.length;
  let hash = "";

  for (let i = 0; i < length; i++) {
    hash += bulk[Math.floor(Math.random() * bulkLen)];
  }
  
  return hash;
}

export default generateHash;
