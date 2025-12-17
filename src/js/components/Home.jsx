import { useEffect, useState } from "react";
import './Home.css';

const Home = () => {

	const [user, setUser] = useState(null)
	const [input, setInput] = useState("")

	async function getData() {
		try {
			let response = await fetch("https://playground.4geeks.com/todo/users/Cesar")
			let data = await response.json()
			setUser(data)
		} catch (error) {
			console.log(error)
		}
        getData()
	}
    
	async function postTask(event) {
		event.preventDefault()

		const newTask = {
			"label": input,
			"is_done": false
		}

		await fetch("https://playground.4geeks.com/todo/todos/Cesar", {
			method: "POST",
			body: JSON.stringify(newTask),
			headers: { "Content-type": "application/json" } 
		})
			.then(resp => {
				console.log(resp.ok);
				console.log(resp.status);
				return resp.json(); 
			})
			.then(data => {
				console.log(data);
			})
			.catch(error => {
				console.log(error);
			});
            getData()
	}

	async function deleteTask(id) {
		await fetch(`https://playground.4geeks.com/todo/todos/${id}`, {
			method: "DELETE",
		})
		getData()
	}

	async function putTask(element) {
		let task = {
			"label": element.label,
			"is_done": true
		}
		await fetch(`https://playground.4geeks.com/todo/todos/${element.id}`, {
			method: "PUT",
			body: JSON.stringify(task), 
			headers: { "Content-type": "application/json" }
		})
		getData()

	}

	useEffect(() => {
		getData()
	}, [])

	return (
		<div className="text-center">
			<h1>{user ? user.name : "cargando"}</h1>
			<form onSubmit={(e) => postTask(e)}>
				<input
					type="text"
					onChange={(e) => setInput(e.target.value)}
					value={input}
					placeholder="Salir a caminar"
				/>
				<button type="submit">
					Añadir tarea
				</button>

			</form>

			{
				user ? user.todos.map((e) => {
					return (
						<div className="task" key={e.id}>
							<span>
								{e.label}

								<div onClick={() => putTask(e)}>
									{e.is_done ? "completo" : "incompleto"}
								</div>
							</span>

							<span onClick={() => deleteTask(e.id)}>x</span>
						</div>
					)
				}) : (
					<span>Cargando...</span>
				)
			}
		</div>
	);
};

export default Home;