import { render, screen } from "@testing-library/react"
import Flips from "./Flips"

describe("Flips component", () => {

    it("should render the component", () => {
        render(<Flips numberOfFlips={0} />)

        expect(screen.getByText(/Number of flips:/)).toBeInTheDocument()
    })

        it("should display the number of flips", () => {
        render(<Flips numberOfFlips={7} />)

        expect(screen.getByText(/7/)).toBeInTheDocument()
    })
})