function ProductInfo() {
  return (
    <section className="info-container">
      <h2 className="product-name">
        Product Name: <span>SoundWave Pro Wireless Headphones</span>
      </h2>
      <p className="price">
        <strong>Price: </strong>$49
      </p>
      <h3 className="product-detail">Description:</h3>
      <p className="detail-para">
        Experience rich, immersive sound with SoundWave Pro. These wireless
        headphones feature active noise cancellation, plush over-ear cushions,
        and up to 30 hours of battery life on a single charge — built for
        all-day comfort whether you're working, commuting, or just relaxing.
      </p>
      <h3 className="features">Key Features:</h3>
      <ul className="list">
        <li>Active noise cancellation (ANC)</li>
        <li>30-hour battery life</li>
        <li>Bluetooth 5.3 for a stable wireless connection</li>
        <li>Foldable design with carrying case</li>
        <li>Built-in microphone</li>
      </ul>
      <p className="stock-status">
        <span>Availability: </span>In stock
      </p>
    </section>
  );
}
export default ProductInfo;
