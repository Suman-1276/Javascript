let n = 5;

for ( i = 0; i < n; i++) {
     ptr= "";

    for (j = 0; j < n; j++) {
        if (
            j == 0 ||                     
            j == n - 1 ||                  
            (i == j && i <= n / 2) ||      
            (i + j == n - 1 && i <= n / 2) 
        ) {
            ptr += "* ";
        } else {
            ptr += "  ";
        }
    }

    console.log(ptr);
}