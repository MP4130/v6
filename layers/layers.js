var wms_layers = [];


        var lyr_orto_google_0 = new ol.layer.Tile({
            'title': 'orto_google',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var lyr_12_1 = new ol.layer.Image({
        opacity: 1,
        
    title: '12<br />' ,
        
maxResolution:0.8401339845678589,

        
        source: new ol.source.ImageStatic({
            url: "./layers/12_1.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [2115426.547443, 6491077.342157, 2116061.034494, 6491512.674920]
        })
    });

lyr_orto_google_0.setVisible(true);lyr_12_1.setVisible(true);
var layersList = [lyr_orto_google_0,lyr_12_1];
