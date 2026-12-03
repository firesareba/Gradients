class colorSource{
    constructor(x, y, strength, hex){
        this.x = x;
        this.y = y;
        this.strength = strength;
        this.hsl = getHSL(hex);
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

let sources = [];
let sourceModal;

for (let i=0; i<surface.width; i++){
    for (let j=0; j<surface.height; j++){
        setPixel(i, j, [0, 1, 0.5]);
    }
}

//listeners
dist_method_picker.addEventListener('change', (event) => {
    updateGradient();
}
);

surface.addEventListener('click', (event) => {
    if (sourceModal){
        document.body.removeChild(sourceModal);
    }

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
    strengthPicker.min = 1;
    strengthPicker.max = 700;
    sourceModal.appendChild(strengthPicker);
    
    var confirmationButton = document.createElement('button');
    confirmationButton.innerHTML = "Ok";
    sourceModal.appendChild(confirmationButton);
    
    document.body.appendChild(sourceModal);
    sourceModal.style.borderRadius = `${sourceModal.clientHeight*0.25}px`;

    confirmationButton.addEventListener('click', (_) => {
        document.body.removeChild(sourceModal);
        sourceModal = null;
        sources.push(new colorSource(event.offsetX, event.offsetY, strengthPicker.value, colorPicker.value));
        console.log(sources);
        updateGradient();
    })
}
);

function updateGradient(){
    var height = surface.height;
    var width = surface.width;
    for (let x = 0; x < height; x++){
        for (let y = 0; y < width ; y++){
            pixel_color = [0, 0, 0];
            var used_sources = 0;
            for (const source of sources){
                var distance = getDistance(x, y, source);
                if (source.strength-distance <= 0){
                    continue;
                }
                used_sources++;
                var strength = Math.max(0, source.strength-distance);
                var alpha = strength/source.strength;
                for (let i=0; i<3; i++){
                    pixel_color[i] += alpha*source.hsl[i];
                }
            }
            for (let i=0; i<3; i++){
                pixel_color[i] /= used_sources;
            }
            setPixel(x, y, pixel_color);
        }
    }
}

function getDistance(x, y, source){
    var original_distance;
    var distance_method = dist_method_picker.value;
    
    if (distance_method == "manhattan"){
        original_distance = Math.abs(x-source.x) + Math.abs(y-source.y);
    } else if (distance_method == "euclidean"){
        original_distance = Math.hypot(x-source.x, y-source.y);
    } else if (distance_method == "chebyshev"){
        original_distance = Math.max(Math.abs(x-source.x), Math.abs(y-source.y));
    }

    return original_distance;
}

function getRGB(hex) {
    var rgb = [
        (hex_to_dec[hex[1]]*16+hex_to_dec[hex[2]])/255,
        (hex_to_dec[hex[3]]*16+hex_to_dec[hex[4]])/255,
        (hex_to_dec[hex[5]]*16+hex_to_dec[hex[6]])/255
    ];
    return rgb;
}

function getHSL(hex){
    var rgb = getRGB(hex);

    var max = Math.max(...rgb);
    var min = Math.min(...rgb);
    var hsl = [0, 0, (max+min)/2];
    hsl[1] = (max == min)? 0: (max-min)/(1-Math.abs(2*hsl[2]-1));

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

function setPixel(x, y, pixel_color) {
    ctx.fillStyle = `hsl(${pixel_color[0]}, ${pixel_color[1]*100}%, ${pixel_color[2]*100}%)`;
    console.log(ctx.fillStyle);
    ctx.fillRect(x, y, 1, 1)
}

function exportGradient(){//not working yet
    console.log("In");
    var download_link = document.createElement('a');
    download_link.download = "random.png";
    download_link.download = surface.toDataURL('image/png');
    document.body.appendChild(download_link);
    console.log("added download link");
    download_link.click();
    document.body.removeChild(download_link);
    console.log("finished download");
}