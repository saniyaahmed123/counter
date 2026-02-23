var value = document.getElementById('count')
var count = 0
function increase() {
    count += 1;
    value.innerText = count;

}
function decrease() {
    if (count > 0) {
        count -= 1;
    }
    value.innerText = count;

}
function reset() {
    count = 0;

    value.innerText = count;

}