function totalValue() {
    let current = new Date()
    const distanceInput = document.getElementById("distanceinput").value;
    const speedInput = document.getElementById("speedinput").value;
    const display = document.getElementById('output');
    let time = (distanceInput/speedInput)*60
    let milisecs = time*60*1000
    let etamili = current.getTime() + milisecs

    let eta = new Date(etamili)
    let html = '';
    if (distanceInput > 0 || speedInput > 0) {
        html += `
            <div>
                <h3> teavel time: ${time} Minutes</h3>
                <h3>Arrival: ${eta.toLocaleTimeString("en-US")}</h3>
            </div>
            `;
    }
    else{
        html += `
            <div>
                <h3>{hrs}</h3>
                <h3>{milisecs}</h3>
            </div>
            `;
    }
display.innerHTML = html;
}


