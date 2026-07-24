import LightGallery from 'lightgallery/react';
import 'lightgallery/css/lightgallery.css';
import 'lightgallery/css/lg-zoom.css';
import 'lightgallery/css/lg-thumbnail.css';
import lgThumbnail from 'lightgallery/plugins/thumbnail';
import lgZoom from 'lightgallery/plugins/zoom';

function Gallery() {
    const onInit = () => {
        console.log('lightGallery has been initialized');
    };
    return (
        <div className="App">
            <LightGallery
                onInit={onInit}
                speed={500}
                plugins={[lgThumbnail, lgZoom]}
            >
      <a href="/anjali.jpeg">
        <img src="/anjali.jpeg" alt="" />
      </a>

      <a href="/img0.jpeg">
        <img src="/img0.jpeg" alt="shristi" />
         <p className="image-name">shristi</p>
      </a>

      <a href="/img1.jpeg">
        <img src="/img1.jpeg" alt="Hills" />
         <p className="image-name">Hills</p>
      </a>

      <a href="/img2.jpeg">
        <img src="/img2.jpeg" alt="Nature" />
         <p className="image-name">Nature</p>
      </a>
            <a href="/img3.jpeg">
            <img src="/img3.jpeg" alt="Rose" />
             <p className="image-name">Rose</p>
      </a>

            <a href="/img4.jpeg">
        <img src="/img4.jpeg" alt="Butterfly" />
          <p className="image-name">Butterfly</p>
        
      </a>

            <a href="/img5.jpeg">
        <img src="/img5.jpeg" alt="Tea Garden" />
          <p className="image-name">Tea Garden</p>
      </a>

            <a href="/img6.jpeg">
        <img src="/img6.jpeg" alt="sunset" />
          <p className="image-name">sunset</p>
      </a>

            <a href="/img7.jpeg">
        <img src="/img7.jpeg" alt="photos" />
          <p className="image-name">photos</p>
      </a>

          <a href="/img8.jpeg">
        <img src="/img8.jpeg" alt="sunset" />
          <p className="image-name">Sunset</p>
      </a>

       <a href="/img9.jpeg">
        <img src="/img9.jpeg" alt="garden" />
          <p className="image-name">garden</p>
      </a>

       <a href="/img10.jpeg">
        <img src="/img10.jpeg" alt="sunshine Dai" />
          <p className="image-name">Sunshine Dai</p>
      </a>

       <a href="/img11.jpeg">
        <img src="/img11.jpeg" alt="Dipesh Dai" />
          <p className="image-name">Dipesh Dai</p>
      </a>


       <a href="/img12.jpeg">
        <img src="/img12.jpeg" alt="Golu Dai"/>
         <p className="image-name">Golu Dai</p>
      </a>

       <a href="/img13.jpeg">
        <img src="/img13.jpeg" alt="Bippu" />
         <p className="image-name">Bippu</p>
      </a>

       <a href="/img14.jpeg">
        <img src="/img14.jpeg" alt="MOMO Dai" />
         <p className="image-name">MOMO Dai</p>
      </a>


       <a href="/img15.jpeg">
        <img src="/img15.jpeg" alt="Sati" />
         <p className="image-name">sati</p>
      </a>

       <a href="/img16.jpeg">
        <img src="/img16.jpeg" alt="" />
      </a>

       <a href="/img17.jpeg">
        <img src="/img17.jpeg" alt="" />
      </a>

       <a href="/img18.jpeg">
        <img src="/img18.jpeg" alt="Anjali" />
         <p className="image-name">Anjali</p>
      </a>

      <a href="/img19.jpeg">
        <img src="/img19.jpeg" alt=" Sunshine Dai" />
         <p className="image-name">Sunshine Dai</p>
      </a>

      <a href="/img20.jpeg">
        <img src="/img20.jpeg" alt="fun-loving" />
          <p className="image-name">fun-loving</p>
      </a>

      <a href="/img20.jpeg">
        <img src="/img20.jpeg" alt="fun-loving" />
          <p className="image-name">fun-loving</p>
      </a>


            </LightGallery>
        </div>
    );
}

export default Gallery
