class password{
    constructor(length){
        this.length = length;
    }

    generate(){
        let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=";
        let password = "";
        for(let i = 0; i < this.length; i++){
            password += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return password;
    }
}

let pwd = new password(12);
// console.log(pwd.generate());

let div = document.createElement('div');
div.style.position = 'fixed';
div.style.top = '10px';
div.style.backgroundColor = 'white';
div.style.border = '1px solid black';
div.style.padding = '10px';
div.innerHTML = `Generated Password: ${pwd.generate()}`;
document.body.appendChild(div);