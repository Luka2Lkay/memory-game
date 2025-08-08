function Flips({ numberOfFlips }) {
    return (
        <div className="font-semibold"><p>Number of flips: <span data-testid="number-of-flips" className="text-green-700">{numberOfFlips}</span></p></div>
    )
}

export default Flips