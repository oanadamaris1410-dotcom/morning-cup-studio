<?xml version="1.0" encoding="UTF-8"?>

<xsl:stylesheet version="1.0"
xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

<xsl:template match="/">

<html>

<head>

<title>Morning Cup Studio XML</title>

<style>

body{
  font-family:Poppins,sans-serif;
  background:#f8f5f0;
  padding:40px;
}

h1{
  color:#5c3d2e;
  text-align:center;
  margin-bottom:40px;
}

.product{
  background:white;
  padding:25px;
  margin-bottom:25px;
  border-radius:20px;
  box-shadow:0 10px 20px rgba(0,0,0,0.08);
}

.product h2{
  color:#5c3d2e;
}

.category{
  color:#c28b59;
  font-weight:bold;
}

.price{
  margin-top:10px;
  font-size:20px;
  font-weight:bold;
}

</style>

</head>

<body>

<h1>Morning Cup Studio</h1>

<xsl:for-each select="shop/products/product">

<div class="product">

<h2>
<xsl:value-of select="name"/>
</h2>

<p class="category">
<xsl:value-of select="category"/>
</p>

<p>
<xsl:value-of select="description"/>
</p>

<div class="price">
<xsl:value-of select="price"/>
</div>

</div>

</xsl:for-each>

</body>

</html>

</xsl:template>

</xsl:stylesheet>