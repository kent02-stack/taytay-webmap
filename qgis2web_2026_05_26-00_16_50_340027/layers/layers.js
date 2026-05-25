var wms_layers = [];


        var lyr_blankmap_0 = new ol.layer.Tile({
            'title': 'blank map',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://a.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}.png'
            })
        });

        var lyr_OSMStandard_1 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_protected_areas_2 = new ol.format.GeoJSON();
var features_protected_areas_2 = format_protected_areas_2.readFeatures(json_protected_areas_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_protected_areas_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_protected_areas_2.addFeatures(features_protected_areas_2);
var lyr_protected_areas_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_protected_areas_2, 
                style: style_protected_areas_2,
                popuplayertitle: 'protected_areas',
                interactive: true,
                title: '<img src="styles/legend/protected_areas_2.png" /> protected_areas'
            });
var format_protected_areageojsonprotected_areas_3 = new ol.format.GeoJSON();
var features_protected_areageojsonprotected_areas_3 = format_protected_areageojsonprotected_areas_3.readFeatures(json_protected_areageojsonprotected_areas_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_protected_areageojsonprotected_areas_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_protected_areageojsonprotected_areas_3.addFeatures(features_protected_areageojsonprotected_areas_3);
var lyr_protected_areageojsonprotected_areas_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_protected_areageojsonprotected_areas_3, 
                style: style_protected_areageojsonprotected_areas_3,
                popuplayertitle: 'protected_area.geojson — protected_areas',
                interactive: true,
                title: '<img src="styles/legend/protected_areageojsonprotected_areas_3.png" /> protected_area.geojson — protected_areas'
            });
var format_roads_4 = new ol.format.GeoJSON();
var features_roads_4 = format_roads_4.readFeatures(json_roads_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_roads_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_roads_4.addFeatures(features_roads_4);
var lyr_roads_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_roads_4, 
                style: style_roads_4,
                popuplayertitle: 'roads',
                interactive: true,
                title: '<img src="styles/legend/roads_4.png" /> roads'
            });
var format_roadsgeojsonroads_5 = new ol.format.GeoJSON();
var features_roadsgeojsonroads_5 = format_roadsgeojsonroads_5.readFeatures(json_roadsgeojsonroads_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_roadsgeojsonroads_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_roadsgeojsonroads_5.addFeatures(features_roadsgeojsonroads_5);
var lyr_roadsgeojsonroads_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_roadsgeojsonroads_5, 
                style: style_roadsgeojsonroads_5,
                popuplayertitle: 'roads.geojson — roads',
                interactive: true,
                title: '<img src="styles/legend/roadsgeojsonroads_5.png" /> roads.geojson — roads'
            });
var format_building_6 = new ol.format.GeoJSON();
var features_building_6 = format_building_6.readFeatures(json_building_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_building_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_building_6.addFeatures(features_building_6);
var lyr_building_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_building_6, 
                style: style_building_6,
                popuplayertitle: 'building',
                interactive: true,
                title: '<img src="styles/legend/building_6.png" /> building'
            });
var format_buildinggeojsonbuilding_7 = new ol.format.GeoJSON();
var features_buildinggeojsonbuilding_7 = format_buildinggeojsonbuilding_7.readFeatures(json_buildinggeojsonbuilding_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_buildinggeojsonbuilding_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_buildinggeojsonbuilding_7.addFeatures(features_buildinggeojsonbuilding_7);
var lyr_buildinggeojsonbuilding_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_buildinggeojsonbuilding_7, 
                style: style_buildinggeojsonbuilding_7,
                popuplayertitle: 'building.geojson — building',
                interactive: true,
                title: '<img src="styles/legend/buildinggeojsonbuilding_7.png" /> building.geojson — building'
            });
var format_places_8 = new ol.format.GeoJSON();
var features_places_8 = format_places_8.readFeatures(json_places_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_places_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_places_8.addFeatures(features_places_8);
var lyr_places_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_places_8, 
                style: style_places_8,
                popuplayertitle: 'places',
                interactive: true,
                title: '<img src="styles/legend/places_8.png" /> places'
            });
var format_placesgeojsonplaces_9 = new ol.format.GeoJSON();
var features_placesgeojsonplaces_9 = format_placesgeojsonplaces_9.readFeatures(json_placesgeojsonplaces_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_placesgeojsonplaces_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_placesgeojsonplaces_9.addFeatures(features_placesgeojsonplaces_9);
var lyr_placesgeojsonplaces_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_placesgeojsonplaces_9, 
                style: style_placesgeojsonplaces_9,
                popuplayertitle: 'places.geojson — places',
                interactive: false,
                title: '<img src="styles/legend/placesgeojsonplaces_9.png" /> places.geojson — places'
            });

lyr_blankmap_0.setVisible(true);lyr_OSMStandard_1.setVisible(true);lyr_protected_areas_2.setVisible(true);lyr_protected_areageojsonprotected_areas_3.setVisible(true);lyr_roads_4.setVisible(true);lyr_roadsgeojsonroads_5.setVisible(true);lyr_building_6.setVisible(true);lyr_buildinggeojsonbuilding_7.setVisible(true);lyr_places_8.setVisible(true);lyr_placesgeojsonplaces_9.setVisible(false);
var layersList = [lyr_blankmap_0,lyr_OSMStandard_1,lyr_protected_areas_2,lyr_protected_areageojsonprotected_areas_3,lyr_roads_4,lyr_roadsgeojsonroads_5,lyr_building_6,lyr_buildinggeojsonbuilding_7,lyr_places_8,lyr_placesgeojsonplaces_9];
lyr_protected_areas_2.set('fieldAliases', {'fid': 'fid', 'name': 'name', });
lyr_protected_areageojsonprotected_areas_3.set('fieldAliases', {'fid': 'fid', 'name': 'name', });
lyr_roads_4.set('fieldAliases', {'fid': 'fid', });
lyr_roadsgeojsonroads_5.set('fieldAliases', {'fid': 'fid', });
lyr_building_6.set('fieldAliases', {'fid': 'fid', 'school ': 'school ', 'house': 'house', 'hospital': 'hospital', 'store': 'store', 'Public building': 'Public building', 'Restaurant': 'Restaurant', });
lyr_buildinggeojsonbuilding_7.set('fieldAliases', {'fid': 'fid', 'school ': 'school ', 'house': 'house', 'hospital': 'hospital', 'store': 'store', 'Public building': 'Public building', 'Restaurant': 'Restaurant', });
lyr_places_8.set('fieldAliases', {'fid': 'fid', 'name': 'name', });
lyr_placesgeojsonplaces_9.set('fieldAliases', {'fid': 'fid', 'name': 'name', });
lyr_protected_areas_2.set('fieldImages', {'fid': '', 'name': '', });
lyr_protected_areageojsonprotected_areas_3.set('fieldImages', {'fid': 'TextEdit', 'name': 'TextEdit', });
lyr_roads_4.set('fieldImages', {'fid': 'TextEdit', });
lyr_roadsgeojsonroads_5.set('fieldImages', {'fid': '', });
lyr_building_6.set('fieldImages', {'fid': 'TextEdit', 'school ': 'TextEdit', 'house': 'TextEdit', 'hospital': 'TextEdit', 'store': 'TextEdit', 'Public building': 'Range', 'Restaurant': 'Range', });
lyr_buildinggeojsonbuilding_7.set('fieldImages', {'fid': '', 'school ': '', 'house': '', 'hospital': '', 'store': '', 'Public building': '', 'Restaurant': '', });
lyr_places_8.set('fieldImages', {'fid': 'TextEdit', 'name': 'TextEdit', });
lyr_placesgeojsonplaces_9.set('fieldImages', {'fid': '', 'name': '', });
lyr_protected_areas_2.set('fieldLabels', {'fid': 'no label', 'name': 'no label', });
lyr_protected_areageojsonprotected_areas_3.set('fieldLabels', {'fid': 'no label', 'name': 'no label', });
lyr_roads_4.set('fieldLabels', {'fid': 'no label', });
lyr_roadsgeojsonroads_5.set('fieldLabels', {'fid': 'no label', });
lyr_building_6.set('fieldLabels', {'fid': 'inline label - visible with data', 'school ': 'inline label - always visible', 'house': 'inline label - visible with data', 'hospital': 'inline label - visible with data', 'store': 'inline label - visible with data', 'Public building': 'inline label - visible with data', 'Restaurant': 'inline label - visible with data', });
lyr_buildinggeojsonbuilding_7.set('fieldLabels', {'fid': 'no label', 'school ': 'inline label - visible with data', 'house': 'no label', 'hospital': 'no label', 'store': 'no label', 'Public building': 'no label', 'Restaurant': 'no label', });
lyr_places_8.set('fieldLabels', {'fid': 'no label', 'name': 'no label', });
lyr_placesgeojsonplaces_9.set('fieldLabels', {'fid': 'no label', 'name': 'no label', });
lyr_placesgeojsonplaces_9.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});