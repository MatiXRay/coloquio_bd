
-- Crear la base de datos si no existe
CREATE DATABASE ejemplo_parcial;
USE ejemplo_parcial;

-- Crear la tabla productos
CREATE TABLE productos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    stock INT NOT NULL, 
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP 
);

DELIMITER //
create procedure sp_cargar_producto(
	in p_id int,
    in p_nombre varchar(100),
    in p_precio decimal(10,2),
    in p_stock int
)



begin
	if p_id = 0 then
		insert into productos (nombre, precio, stock)
        values (p_nombre, p_precio, p_stock);
	else
		update productos
		set
			nombre = p_nombre,
            precio = p_precio,
            stock = p_stock
		where id = p_id;
	end if;
end //
DELIMITER ;

select * from productos;

call sp_cargar_producto(1,'Banana',1500.00,100);



