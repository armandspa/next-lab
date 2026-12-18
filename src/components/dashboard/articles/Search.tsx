const Search = () => {
    return(
        <><div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
					<input
						type="text"
						placeholder="Cari artikel..."
						className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-blue-500 sm:max-w-xs"
					/>

					<select className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-600 outline-none focus:border-blue-500">
						<option>Semua Status</option>
						<option>Published</option>
						<option>Draft</option>
					</select>
				</div>
        </>
    )
}

export default Search