class colorSource{
    constructor(x, y, strength, hex, dist_method){
        this.x = x;
        this.y = y;
        this.strength = strength;
        this.rgb = getRGB(hex);
        this.hsl = getHSL(hex);
        this.dist_method = dist_method;
    }
}

const hex_to_dec = {
    '0':0,
    '1':1,
    '2':2,
    '3':3,
    '4':4,
    '5':5,
    '6':6,
    '7':7,
    '8':8,
    '9':9,
    'a':10,
    'b':11,
    'c':12,
    'd':13,
    'e':14,
    'f':15,
};

const surface = document.getElementById("gradient-surface");
const ctx = surface.getContext("2d");
const dist_method_picker = document.getElementById("distance-type");
const sources_editor = document.getElementsByClassName("sources-editor")[0];
const image_upload = document.getElementById("img-upload");

let bgColor = [0, 0, 0];
let sources = [];
let sourceModal;

surface.addEventListener('click', async (event) => {
    if (sourceModal){
        document.body.removeChild(sourceModal);
    }

    await sourceFromModal(event);
    addToEditor(sources.length -1);
}
);

sources_editor.addEventListener('input', (event) => {
    console.log("HI")
    updateSources();
    updateGradient();
});

//Need listener on changing type of distance

// image_upload.addEventListener('input', (event) => {
//     let file = image_upload.files[0];
//     let url = URL.createObjectURL(file);
//     let img = new Image();

//     img.onload = () => {
//         ctx.drawImage(img, 0, 0, img.width, img.width, 0, 0, surface.width, surface.height);
//         updateGradient(true);
//     }

//     img.src = url;
//     console.log("drawn");
// });

function addToEditor(source_idx){
    var source = sources[source_idx];

    var sourceEditor = document.createElement('li');
    sourceEditor.id = `source-editor-${source_idx}`;
    sourceEditor.class = "source-editors";
    sourceEditor.style.display = "flex";
    sourceEditor.style.padding = "0.5%";
    
    var colorPicker = document.createElement('input');
    colorPicker.type = 'color';
    colorPicker.value = hexFromRGB(source.rgb);
    sourceEditor.appendChild(colorPicker);
    
    var strengthPicker = document.createElement('input');
    strengthPicker.type = "range";
    strengthPicker.min = 100;
    strengthPicker.max = 750;
    strengthPicker.value = source.strength;
    sourceEditor.appendChild(strengthPicker);

    //region
    var distancePicker = document.createElement('select');
    var queenType = document.createElement('option');
    queenType.value = 'queen';
    queenType.innerHTML = 'Queen';
    distancePicker.appendChild(queenType);
    var rookType = document.createElement('option');
    rookType.value = 'rook';
    rookType.innerHTML = 'Rook';
    distancePicker.appendChild(rookType);
    var knightType = document.createElement('option');
    knightType.value = 'knight';
    knightType.innerHTML = 'Knight';
    distancePicker.appendChild(knightType);
    var bishopType = document.createElement('option');
    bishopType.value = 'bishop';
    bishopType.innerHTML = 'Bishop';
    distancePicker.appendChild(bishopType);
    var euclideanType = document.createElement('option');
    euclideanType.value = 'euclidean';
    euclideanType.innerHTML = 'Euclidean';
    distancePicker.appendChild(euclideanType);

    sourceEditor.appendChild(distancePicker);
    //endregion
    
    var deleteSource = document.createElement('button');
    deleteSource.innerHTML = "X";
    sourceEditor.appendChild(deleteSource);

    deleteSource.addEventListener('click', (_) => {
        sources.splice(source_idx, 1);
        console.log(sources);
        sources_editor.removeChild(document.getElementById(`source-editor-${source_idx}`));
        updateGradient();
    });
    
    sourceEditor.style.borderRadius = `${sourceEditor.clientHeight*0.25}px`;
    sources_editor.appendChild(sourceEditor);
}

function getColorType(){
    return document.querySelector('input[name="color-type"]:checked').value;
}

function updateSources(){
    console.log("HI Again")//doesn't have a class?
    let source_editors = document.getElementsByClassName("source-editors");
    console.log(sources_editor);

    for (let i=0; i<source_editors.length; i++){
        sources[i].rgb = getRGB(source_editors[i].querySelector('input[type="color"]').value);
        console.log(getRGB(source_editors[i].querySelector('input[type="color"]').value));
        sources[i].strength = source_editors[i].querySelector('input[type="range"]').value;
        sources[i].dist_method = source_editors[i].querySelector('select').value;
    }
}

async function sourceFromModal(event){
    sourceModal = document.createElement('div');
    sourceModal.style.position = 'absolute';
    sourceModal.style.left = `${event.clientX}px`;
    sourceModal.style.top = `${event.clientY}px`;
    sourceModal.style.backgroundColor = "BurlyWood";
    sourceModal.style.display = "flex";
    sourceModal.style.padding = "0.5%";
    
    var colorPicker = document.createElement('input');
    colorPicker.type = 'color';
    colorPicker.value = "#ff0000"
    sourceModal.appendChild(colorPicker);

    var strengthPicker = document.createElement('input');
    strengthPicker.type = "range";
    strengthPicker.min = 100;
    strengthPicker.max = 750;
    sourceModal.appendChild(strengthPicker);
    
    var distancePicker = document.createElement('select');
    var queenType = document.createElement('option');
    queenType.value = 'queen';
    queenType.innerHTML = 'Queen';
    distancePicker.appendChild(queenType);
    var rookType = document.createElement('option');
    rookType.value = 'rook';
    rookType.innerHTML = 'Rook';
    distancePicker.appendChild(rookType);
    var knightType = document.createElement('option');
    knightType.value = 'knight';
    knightType.innerHTML = 'Knight';
    distancePicker.appendChild(knightType);
    var bishopType = document.createElement('option');
    bishopType.value = 'bishop';
    bishopType.innerHTML = 'Bishop';
    distancePicker.appendChild(bishopType);
    var euclideanType = document.createElement('option');
    euclideanType.value = 'euclidean';
    euclideanType.innerHTML = 'Euclidean';
    distancePicker.appendChild(euclideanType);

    sourceModal.appendChild(distancePicker);

    var confirmationButton = document.createElement('button');
    confirmationButton.innerHTML = "Ok";
    sourceModal.appendChild(confirmationButton);
    
    document.body.appendChild(sourceModal);
    sourceModal.style.borderRadius = `${sourceModal.clientHeight*0.25}px`;

    await new Promise( (resolve) =>{
        confirmationButton.addEventListener('click', (clickEvent) => {
            document.body.removeChild(sourceModal);
            sourceModal = null;
            sources.push(new colorSource(event.offsetX, event.offsetY, strengthPicker.value, colorPicker.value, distancePicker.value));
            updateGradient();
            resolve(clickEvent);
        }, {once: true})
    });
}

function updateGradient(with_image=false){
    let data;
    if (with_image){
        data = ctx.getImageData(0, 0, surface.width, surface.height).data;
    }
    
    var height = surface.height;
    var width = surface.width;
    for (let x = 0; x < width; x++){
        for (let y = 0; y < height ; y++){
            var pixel_color = [0, 0, 0, 0, 0];

            var sum_scaled = 0;
            var influential_sources = 0;

            for (const source of sources){
                var distance = getDistance(x, y, source);
                if (source.strength-distance <= 0 || distance == 0){
                    continue;
                }
                influential_sources += 1;

                var scaled_strength = (source.strength-distance)/source.strength;
                sum_scaled += scaled_strength;

                if (getColorType() == 'rgb'){
                    for (let i=0; i<3; i++){
                        pixel_color[i] += scaled_strength*source.rgb[i];
                    }
                } else if (getColorType() == 'hsl'){
                    for (let i=1; i<3; i++){
                        pixel_color[i] += scaled_strength*source.hsl[i];
                    }
                    pixel_color[3] += scaled_strength*Math.cos(Math.PI/180*source.hsl[0]);
                    pixel_color[4] += scaled_strength*Math.sin(Math.PI/180*source.hsl[0]);
                }

               
            }

            if (influential_sources > 0){
                if (sum_scaled>0){
                    for (let i=0; i<3; i++){
                        pixel_color[i] /= sum_scaled;
                    }

                    if (getColorType() == 'hsl'){
                        pixel_color[0] = Math.atan2(pixel_color[4], pixel_color[3]);
                        if (pixel_color[0] < 0){
                            pixel_color[0] += 2*Math.PI
                        }

                        pixel_color[0] *= 180/Math.PI;
                    }
                }
                if (with_image){
                    var start = (y*surface.width+x)*4;
                    var grey_val = (data[start]+data[start+1]+data[start+2])/3;
                    pixel_color = [pixel_color[0]+grey_val/2, pixel_color[1]+grey_val/2, pixel_color[2]+grey_val/2];
                    influential_sources += 1;
                }
                setPixel(x, y, pixel_color);
            }
        }
    }
}

function getDistance(x, y, source){
    var original_distance;
    
    if (source.dist_method == "euclidean"){
        original_distance = Math.hypot(x-source.x, y-source.y);
    } else if (source.dist_method == "bishop"){
        if ((Math.abs(x-source.x)+Math.abs(y-source.y))%2 == 0){
            original_distance = Math.max(Math.abs(x-source.x), Math.abs(y-source.y));
        } else {
            return -1;
        }
    } else if (source.dist_method == "rook"){
        original_distance = Math.abs(x-source.x) + Math.abs(y-source.y);
    } else if (source.dist_method == "queen"){
        original_distance = Math.max(Math.abs(x-source.x), Math.abs(y-source.y));
    } else if (source.dist_method == "pawn"){//NEEDS IMPLEMENTATION
        //NEEDS IMPLEMENTATION
    } else if (source.dist_method == "knight"){//NEEDS IMPLEMENTATION
        //NEEDS IMPLEMENTATION
    }

    return original_distance;
}

function getRGB(hex) {
    var rgb = [
        (hex_to_dec[hex[1]]*16+hex_to_dec[hex[2]]),
        (hex_to_dec[hex[3]]*16+hex_to_dec[hex[4]]),
        (hex_to_dec[hex[5]]*16+hex_to_dec[hex[6]])
    ];
    return rgb;
}

function getHSL(hex){
    var rgb = getRGB(hex);
    for (let i=0; i<rgb.length; i++){
        rgb[i] /= 255;
    }

    var max = Math.max(...rgb);
    var min = Math.min(...rgb);
    var hsl = [0, 0, ((max+min)/2)];
    hsl[1] = (max == min)? 0: (max-min)/(1-Math.abs(2*hsl[2]-1))*100;
    hsl[2] *= 100;

    if (max == min){
        hsl[0] = 0;
    } else if (max == rgb[0]){
        hsl[0] = (60*(((rgb[1]-rgb[2])/(max-min)) % 6)+360)%360;
    } else if (max == rgb[1]){
        hsl[0] = 60*(((rgb[2]-rgb[0])/(max-min))+2);
    } else if (max == rgb[2]){
        hsl[0] = 60*(((rgb[0]-rgb[1])/(max-min))+4)
    }

    return hsl;
}

function hexFromRGB(rgb){
    var hex = "#";
    for (let i=0; i<3; i++){
        var currComponent = "";
        if (rgb[i] < 16){
            currComponent += "0";
            if (rgb[i] < 10){
                currComponent += rgb[i];
            } else {
                currComponent += String.fromCharCode(97+rgb[i]-10);
            }
        } else {
            if (Math.floor(rgb[i]/16) < 10){
                currComponent += Math.floor(rgb[i]/16);
            } else {
                currComponent += String.fromCharCode(97+Math.floor(rgb[i]/16)-10);
            }
            currComponent += 'f';
        }
        hex += currComponent;
    }

    return hex;
}

function setPixel(x, y, pixel_color) {
    if (getColorType() == 'rgb'){
        ctx.fillStyle = `rgb(${pixel_color[0]}, ${pixel_color[1]}, ${pixel_color[2]})`;
    } else if (getColorType() == 'hsl'){
        ctx.fillStyle = `hsl(${pixel_color[0]}, ${pixel_color[1]}%, ${pixel_color[2]}%)`;
    }

    ctx.fillRect(x, y, 1, 1)
}

function exportGradient(){//not working yet
    console.log("In");
    var download_link = document.createElement('a');
    download_link.download = "Gradient.png";
    download_link.href = surface.toDataURL('image/png');
    document.body.appendChild(download_link);
    console.log("added download link");
    download_link.click();
    document.body.removeChild(download_link);
    console.log("finished download");
}